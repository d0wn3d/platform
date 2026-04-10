const { gobitsToGoByte, calculateDuffBalance } = require('../../../utils');

/**
 * Return the total balance of an account (confirmed + unconfirmed).
 * @param displayGobits {boolean} True by default. Set the returned format : Duff/gobyte.
 * @return {number} Balance in gobyte
 */
function getTotalBalance(displayGobits = true) {
  const {
    walletId, storage, accountPath, network,
  } = this;

  const { addresses } = storage.getWalletStore(walletId).getPathState(accountPath);

  const chainStore = storage.getChainStore(network);

  const totalSat = (calculateDuffBalance(Object.values(addresses), chainStore, 'total'));
  return (displayGobits) ? totalSat : gobitsToGoByte(totalSat);
}

module.exports = getTotalBalance;
