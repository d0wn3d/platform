const crypto = require('crypto');
const GoByte = require('gobyte');

const { PlatformProtocol: { Identifier } } = GoByte;

/**
 * Generate random identity ID
 *
 * @return {Identifier}
 */
function generateRandomIdentifier() {
  return new Identifier(crypto.randomBytes(32));
}

module.exports = generateRandomIdentifier;
