// Entry point for DAPI.
const dotenv = require('dotenv');
const grpc = require('@grpc/grpc-js');

const {
  server: {
    createServer,
  },
} = require('@gobyteevo/grpc-common');

const {
  getCoreDefinition,
  getPlatformDefinition,
} = require('@gobyteevo/dapi-grpc');

const GoBytePlatformProtocol = require('@gobyteevo/dpp');

const { client: RpcClient } = require('jayson/promise');

const WsClient = require('../lib/externalApis/tendergobyte/WsClient');

// Load config from .env
dotenv.config();

const config = require('../lib/config');
const { validateConfig } = require('../lib/config/validator');
const log = require('../lib/log');
const rpcServer = require('../lib/rpcServer/server');
const DriveClient = require('../lib/externalApis/drive/DriveClient');
const gobyteCoreRpcClient = require('../lib/externalApis/gobytecore/rpc');
const BlockchainListener = require('../lib/externalApis/tendergobyte/BlockchainListener');
const DriveStateRepository = require('../lib/dpp/DriveStateRepository');

const coreHandlersFactory = require(
  '../lib/grpcServer/handlers/core/coreHandlersFactory',
);
const platformHandlersFactory = require(
  '../lib/grpcServer/handlers/platform/platformHandlersFactory',
);

async function main() {
  /* Application start */
  const configValidationResult = validateConfig(config);
  if (!configValidationResult.isValid) {
    configValidationResult.validationErrors.forEach(log.error);
    log.log('Aborting DAPI startup due to config validation errors');
    process.exit();
  }

  const isProductionEnvironment = process.env.NODE_ENV === 'production';

  log.info('Connecting to Drive');
  const driveClient = new DriveClient({
    host: config.tendermintCore.host,
    port: config.tendermintCore.port,
  });

  const rpcClient = RpcClient.http({
    host: config.tendermintCore.host,
    port: config.tendermintCore.port,
  });

  const tenderGoByteWsClient = new WsClient({
    host: config.tendermintCore.host,
    port: config.tendermintCore.port,
  });

  const dppForParsingContracts = new GoBytePlatformProtocol();
  await dppForParsingContracts.initialize();
  const driveStateRepository = new DriveStateRepository(driveClient, dppForParsingContracts);

  log.info(`Connecting to Tendergobyte on ${config.tendermintCore.host}:${config.tendermintCore.port}`);

  tenderGoByteWsClient.on('error', (e) => {
    log.error('Tendergobyte connection error', e);

    process.exit(1);
  });

  await tenderGoByteWsClient.connect();

  const blockchainListener = new BlockchainListener(tenderGoByteWsClient);
  blockchainListener.start();

  log.info('Connection to Tendergobyte established.');

  // Start JSON RPC server
  log.info('Starting JSON RPC server');
  rpcServer.start({
    port: config.rpcServer.port,
    networkType: config.network,
    gobytecoreAPI: gobyteCoreRpcClient,
    log,
  });
  log.info(`JSON RPC server is listening on port ${config.rpcServer.port}`);

  const dpp = new GoBytePlatformProtocol({
    stateRepository: driveStateRepository,
  });
  await dpp.initialize();

  // Start GRPC server
  log.info('Starting GRPC server');

  const coreHandlers = coreHandlersFactory(
    gobyteCoreRpcClient,
    isProductionEnvironment,
  );
  const platformHandlers = platformHandlersFactory(
    rpcClient,
    blockchainListener,
    driveClient,
    dpp,
    isProductionEnvironment,
  );

  const grpcApiServer = createServer(getCoreDefinition(0), coreHandlers);

  grpcApiServer.addService(getPlatformDefinition(0).service, platformHandlers);

  grpcApiServer.bindAsync(
    `0.0.0.0:${config.grpcServer.port}`,
    grpc.ServerCredentials.createInsecure(),
    () => {
      grpcApiServer.start();
    },
  );

  log.info(`GRPC API RPC server is listening on port ${config.grpcServer.port}`);

  // Display message that everything is ok
  log.info(`DAPI Core process is up and running in ${config.livenet ? 'livenet' : 'testnet'} mode`);
  log.info(`Network is ${config.network}`);
}

main().catch((e) => {
  log.error(e.stack);

  process.exit(1);
});

process.on('unhandledRejection', (e) => {
  log.error(e);

  process.exit(1);
});

// break on ^C
process.on('SIGINT', () => {
  process.exit();
});
