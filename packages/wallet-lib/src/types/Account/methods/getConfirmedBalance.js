const { gobitsToGoByte, calculateDuffBalance } = require('../../../utils');

/**
 * Return the confirmed balance of an account.
 * @param {boolean} [displayGobits=true] - Set the returned format : Duff/gobyte.
 * @return {number} Balance in gobyte
 */
function getConfirmedBalance(displayGobits = true) {
  const {
    walletId, storage, accountPath, network,
  } = this;

  const { addresses } = storage.getWalletStore(walletId).getPathState(accountPath);

  const chainStore = storage.getChainStore(network);
  const totalSat = (calculateDuffBalance(Object.values(addresses), chainStore, 'confirmed'));
  return (displayGobits) ? totalSat : gobitsToGoByte(totalSat);
}

module.exports = getConfirmedBalance;
