const GoByte = require('gobyte');

const fundWallet = require('@gobyteevo/wallet-lib/src/utils/fundWallet');

const {
  contractId: dpnsContractId,
} = require('@gobyteevo/dpns-contract/lib/systemIds');

const getDAPISeeds = require('./getDAPISeeds');

const createFaucetClient = require('./createFaucetClient');

let faucetClient;

/**
 * Create and fund GoByteJS client
 * @param {number} amount - amount of Gobits to fund wallet with
 * @param {string} [HDPrivateKey]
 * @returns {Promise<Client>}
 */
async function createClientWithFundedWallet(amount, HDPrivateKey = undefined) {
  const useFaucetWalletStorage = process.env.FAUCET_WALLET_USE_STORAGE === 'true';
  const seeds = getDAPISeeds();

  const clientOpts = {
    seeds,
    network: process.env.NETWORK,
    apps: {
      dpns: {
        contractId: dpnsContractId,
      },
    },
  };

  if (!faucetClient || (faucetClient && useFaucetWalletStorage)) {
    faucetClient = createFaucetClient();
  }

  const walletOptions = {
    waitForInstantLockTimeout: 120000,
  };

  if (process.env.SKIP_SYNC_BEFORE_HEIGHT && HDPrivateKey) {
    walletOptions.unsafeOptions = {
      skipSynchronizationBeforeHeight: process.env.SKIP_SYNC_BEFORE_HEIGHT,
    };
  }

  if (HDPrivateKey) {
    walletOptions.HDPrivateKey = HDPrivateKey;
  } else {
    walletOptions.mnemonic = null;
  }

  const client = new GoByte.Client({
    ...clientOpts,
    wallet: walletOptions,
  });

  await fundWallet(faucetClient.wallet, client.wallet, amount);

  if (useFaucetWalletStorage) {
    await faucetClient.wallet.disconnect();
  }

  return client;
}

module.exports = createClientWithFundedWallet;
