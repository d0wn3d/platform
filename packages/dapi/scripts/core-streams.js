const dotenv = require('dotenv');
const grpc = require('@grpc/grpc-js');

const {
  client: {
    converters: {
      jsonToProtobufFactory,
      protobufToJsonFactory,
    },
  },
  server: {
    createServer,
    jsonToProtobufHandlerWrapper,
    error: {
      wrapInErrorHandlerFactory,
    },
  },
} = require('@gobyteevo/grpc-common');

const {
  v0: {
    TransactionsWithProofsRequest,
    BlockHeadersWithChainLocksRequest,
    pbjs: {
      TransactionsWithProofsRequest: PBJSTransactionsWithProofsRequest,
      TransactionsWithProofsResponse: PBJSTransactionsWithProofsResponse,
      BlockHeadersWithChainLocksRequest: PBJSBlockHeadersWithChainLocksRequest,
      BlockHeadersWithChainLocksResponse: PBJSBlockHeadersWithChainLocksResponse,
    },
  },
  getCoreDefinition,
} = require('@gobyteevo/dapi-grpc');

const ChainDataProvider = require('../lib/chainDataProvider/ChainDataProvider');

// Load config from .env
dotenv.config();

const config = require('../lib/config');
const { validateConfig } = require('../lib/config/validator');
const log = require('../lib/log');

const BlockHeadersCache = require('../lib/chainDataProvider/BlockHeadersCache');
const ZmqClient = require('../lib/externalApis/gobytecore/ZmqClient');
const gobyteCoreRpcClient = require('../lib/externalApis/gobytecore/rpc');

const BloomFilterEmitterCollection = require('../lib/bloomFilter/emitter/BloomFilterEmitterCollection');

const testTransactionAgainstFilterCollectionFactory = require('../lib/transactionsFilter/testRawTransactionAgainstFilterCollectionFactory');
const emitBlockEventToFilterCollectionFactory = require('../lib/transactionsFilter/emitBlockEventToFilterCollectionFactory');
const testTransactionsAgainstFilter = require('../lib/transactionsFilter/testTransactionAgainstFilter');
const emitInstantLockToFilterCollectionFactory = require('../lib/transactionsFilter/emitInstantLockToFilterCollectionFactory');
const subscribeToTransactionsWithProofsHandlerFactory = require('../lib/grpcServer/handlers/tx-filter-stream/subscribeToTransactionsWithProofsHandlerFactory');
const subscribeToBlockHeadersWithChainLocksHandlerFactory = require('../lib/grpcServer/handlers/blockheaders-stream/subscribeToBlockHeadersWithChainLocksHandlerFactory');
const getHistoricalBlockHeadersIteratorFactory = require('../lib/grpcServer/handlers/blockheaders-stream/getHistoricalBlockHeadersIteratorFactory');
const subscribeToNewBlockHeaders = require('../lib/grpcServer/handlers/blockheaders-stream/subscribeToNewBlockHeaders');

const subscribeToNewTransactions = require('../lib/transactionsFilter/subscribeToNewTransactions');
const getHistoricalTransactionsIteratorFactory = require('../lib/transactionsFilter/getHistoricalTransactionsIteratorFactory');
const getMemPoolTransactionsFactory = require('../lib/transactionsFilter/getMemPoolTransactionsFactory');

async function main() {
  // Validate config
  const configValidationResult = validateConfig(config);
  if (!configValidationResult.isValid) {
    configValidationResult.validationErrors.forEach(log.error);
    log.error('Aborting DAPI startup due to config validation errors');
    process.exit();
  }

  const isProductionEnvironment = process.env.NODE_ENV === 'production';

  // Subscribe to events from GoByte Core
  const gobyteCoreZmqClient = new ZmqClient(config.gobytecore.zmq.host, config.gobytecore.zmq.port);

  // Bind logs on ZMQ connection events
  gobyteCoreZmqClient.on(ZmqClient.events.DISCONNECTED, log.warn);
  gobyteCoreZmqClient.on(ZmqClient.events.CONNECTION_DELAY, log.warn);
  gobyteCoreZmqClient.on(ZmqClient.events.MONITOR_ERROR, log.warn);

  // Wait until zmq connection is established
  log.info(`Connecting to gobytecore ZMQ on ${gobyteCoreZmqClient.connectionString}`);

  await gobyteCoreZmqClient.start();

  log.info('Connection to ZMQ established.');

  // Add ZMQ event listeners
  const bloomFilterEmitterCollection = new BloomFilterEmitterCollection();
  const emitBlockEventToFilterCollection = emitBlockEventToFilterCollectionFactory(
    bloomFilterEmitterCollection,
  );
  const testRawTransactionAgainstFilterCollection = testTransactionAgainstFilterCollectionFactory(
    bloomFilterEmitterCollection,
  );
  const emitInstantLockToFilterCollection = emitInstantLockToFilterCollectionFactory(
    bloomFilterEmitterCollection,
  );

  // Send raw transactions via `subscribeToTransactionsWithProofs` stream if matched
  gobyteCoreZmqClient.on(
    gobyteCoreZmqClient.topics.rawtx,
    testRawTransactionAgainstFilterCollection,
  );

  // Send merkle blocks via `subscribeToTransactionsWithProofs` stream
  gobyteCoreZmqClient.on(
    gobyteCoreZmqClient.topics.rawblock,
    emitBlockEventToFilterCollection,
  );

  // TODO: check if we can receive this event before 'rawtx', and if we can,
  // we need to test tx in this message first before emitng lock to the bloom
  // filter collection
  // Send transaction instant locks via `subscribeToTransactionsWithProofs` stream
  gobyteCoreZmqClient.on(
    gobyteCoreZmqClient.topics.rawtxlocksig,
    emitInstantLockToFilterCollection,
  );

  const blockHeadersCache = new BlockHeadersCache();

  const chainDataProvider = new ChainDataProvider(gobyteCoreRpcClient,
    gobyteCoreZmqClient, blockHeadersCache);
  await chainDataProvider.init();

  // Start GRPC server
  log.info('Starting GRPC server');

  const wrapInErrorHandler = wrapInErrorHandlerFactory(log, isProductionEnvironment);

  const getHistoricalTransactionsIterator = getHistoricalTransactionsIteratorFactory(
    gobyteCoreRpcClient,
  );

  const getHistoricalBlockHeadersIterator = getHistoricalBlockHeadersIteratorFactory(
    chainDataProvider,
  );

  const getMemPoolTransactions = getMemPoolTransactionsFactory(
    gobyteCoreRpcClient,
    testTransactionsAgainstFilter,
  );

  const subscribeToTransactionsWithProofsHandler = subscribeToTransactionsWithProofsHandlerFactory(
    getHistoricalTransactionsIterator,
    subscribeToNewTransactions,
    bloomFilterEmitterCollection,
    testTransactionsAgainstFilter,
    gobyteCoreRpcClient,
    getMemPoolTransactions,
  );

  const wrappedSubscribeToTransactionsWithProofs = jsonToProtobufHandlerWrapper(
    jsonToProtobufFactory(
      TransactionsWithProofsRequest,
      PBJSTransactionsWithProofsRequest,
    ),
    protobufToJsonFactory(
      PBJSTransactionsWithProofsResponse,
    ),
    wrapInErrorHandler(subscribeToTransactionsWithProofsHandler),
  );

  // eslint-disable-next-line operator-linebreak
  const subscribeToBlockHeadersWithChainLocksHandler =
    subscribeToBlockHeadersWithChainLocksHandlerFactory(
      getHistoricalBlockHeadersIterator,
      gobyteCoreRpcClient,
      chainDataProvider,
      gobyteCoreZmqClient,
      subscribeToNewBlockHeaders,
    );

  const wrappedSubscribeToBlockHeadersWithChainLocks = jsonToProtobufHandlerWrapper(
    jsonToProtobufFactory(
      BlockHeadersWithChainLocksRequest,
      PBJSBlockHeadersWithChainLocksRequest,
    ),
    protobufToJsonFactory(
      PBJSBlockHeadersWithChainLocksResponse,
    ),
    wrapInErrorHandler(subscribeToBlockHeadersWithChainLocksHandler),
  );

  const grpcServer = createServer(
    getCoreDefinition(0),
    {
      subscribeToTransactionsWithProofs: wrappedSubscribeToTransactionsWithProofs,
      subscribeToBlockHeadersWithChainLocks: wrappedSubscribeToBlockHeadersWithChainLocks,
    },
  );

  grpcServer.bindAsync(
    `0.0.0.0:${config.txFilterStream.grpcServer.port}`,
    grpc.ServerCredentials.createInsecure(),
    () => {
      grpcServer.start();
    },
  );

  log.info(`GRPC server is listening on port ${config.txFilterStream.grpcServer.port}`);

  // Display message that everything is ok
  log.info(`DAPI TxFilterStream process is up and running in ${config.livenet ? 'livenet' : 'testnet'} mode`);
  log.info(`Network is ${config.network}`);
}

main().catch((e) => {
  log.error(e.stack);
  process.exit();
});
