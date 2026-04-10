const { gobitsToGoByte, calculateDuffBalance } = require('../../../utils');

/**
 * Return the total balance of unconfirmed utxo
 * @param displayGobits {boolean} True by default. Set the returned format : Duff/gobyte.
 * @return {number} Balance in gobyte
 */
function getUnconfirmedBalance(displayGobits = true) {
  const {
    walletId, storage, accountPath, network,
  } = this;

  const { addresses } = storage.getWalletStore(walletId).getPathState(accountPath);

  const chainStore = storage.getChainStore(network);
  const totalSat = (calculateDuffBalance(Object.values(addresses), chainStore, 'unconfirmed'));
  return (displayGobits) ? totalSat : gobitsToGoByte(totalSat);
}

module.exports = getUnconfirmedBalance;
