const GoByte = require('gobyte');

const { contractId } = require('@gobyteevo/dpns-contract/lib/systemIds');

const getDAPISeeds = require('./getDAPISeeds');

function createClientWithoutWallet() {
  return new GoByte.Client({
    seeds: getDAPISeeds(),
    network: process.env.NETWORK,
    apps: {
      dpns: {
        contractId,
      },
    },
  });
}

module.exports = createClientWithoutWallet;
