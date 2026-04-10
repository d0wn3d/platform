const WalletLibError = require('./WalletLibError');

class InvalidGoBytecoreTransaction extends WalletLibError {
  constructor(tx, reason = 'A GoBytecore Transaction object or valid rawTransaction is required') {
    super(`${reason}: ${tx.toString()}`);
  }
}

module.exports = InvalidGoBytecoreTransaction;
