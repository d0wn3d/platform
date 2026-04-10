const GoBytecore = require('@gobyteevo/gobytecore-lib');

module.exports = function getNetwork(network) {
  return GoBytecore.Networks[network].toString() || GoBytecore.Networks.testnet.toString();
};
