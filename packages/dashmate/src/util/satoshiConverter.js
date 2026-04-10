const SATOSHI_MULTIPLIER = 10 ** 8;

/**
 * Convert satoshis to GoByte
 *
 * @param {number} satoshi
 *
 * @returns {number}
 */
function toGoByte(satoshi) {
  return satoshi / SATOSHI_MULTIPLIER;
}

/**
 * Convert gobyte to satoshis
 *
 * @param {number} gobyte
 *
 * @return {number}
 */
function toSatoshi(gobyte) {
  return gobyte * SATOSHI_MULTIPLIER;
}

module.exports = {
  toGoByte,
  toSatoshi,
};
