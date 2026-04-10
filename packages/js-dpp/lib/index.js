const GoBytePlatformProtocol = require('./GoBytePlatformProtocol');

const Identity = require('./identity/Identity');
const IdentityPublicKey = require('./identity/IdentityPublicKey');
const Identifier = require('./identifier/Identifier');

const DataContractFactory = require('./dataContract/DataContractFactory');

const consensusErrorCodes = require('./errors/consensus/codes');

const protocolVersion = require('./version/protocolVersion');

GoBytePlatformProtocol.DataContractFactory = DataContractFactory;

GoBytePlatformProtocol.Identity = Identity;
GoBytePlatformProtocol.IdentityPublicKey = IdentityPublicKey;
GoBytePlatformProtocol.Identifier = Identifier;

GoBytePlatformProtocol.version = protocolVersion.latestVersion;

GoBytePlatformProtocol.ConsensusErrors = Object.values(consensusErrorCodes)
  .reduce((obj, ConsensusErrorClass) => {
    // eslint-disable-next-line no-param-reassign
    obj[ConsensusErrorClass.name] = ConsensusErrorClass;

    return obj;
  }, {});

module.exports = GoBytePlatformProtocol;
