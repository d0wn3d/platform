/**
 *
 * @param {registerSystemDataContract} registerSystemDataContract
 * @param {registerTopLevelDomain} registerTopLevelDomain
 * @param {Identifier} dpnsContractId
 * @param {Identifier} dpnsOwnerId
 * @param {PublicKey} dpnsOwnerMasterPublicKey
 * @param {PublicKey} dpnsOwnerSecondPublicKey
 * @param {Object} dpnsDocuments
 * @param {Identifier} featureFlagsContractId
 * @param {Identifier} featureFlagsOwnerId
 * @param {PublicKey} featureFlagsOwnerMasterPublicKey
 * @param {PublicKey} featureFlagsOwnerSecondPublicKey
 * @param {Object} featureFlagsDocuments
 * @param {Identifier} masternodeRewardSharesContractId
 * @param {Identifier} masternodeRewardSharesOwnerId
 * @param {PublicKey} masternodeRewardSharesOwnerMasterPublicKey
 * @param {PublicKey} masternodeRewardSharesOwnerSecondPublicKey
 * @param {Object} masternodeRewardSharesDocuments
 * @param {Identifier} gobytepayContractId
 * @param {Identifier} gobytepayOwnerId
 * @param {PublicKey} gobytepayOwnerMasterPublicKey
 * @param {PublicKey} gobytepayOwnerSecondPublicKey
 * @param {Object} gobytepayDocuments
 *
 * @return {registerSystemDataContracts}
 */
function registerSystemDataContractsFactory(
  registerSystemDataContract,
  registerTopLevelDomain,
  dpnsContractId,
  dpnsOwnerId,
  dpnsOwnerMasterPublicKey,
  dpnsOwnerSecondPublicKey,
  dpnsDocuments,
  featureFlagsContractId,
  featureFlagsOwnerId,
  featureFlagsOwnerMasterPublicKey,
  featureFlagsOwnerSecondPublicKey,
  featureFlagsDocuments,
  masternodeRewardSharesContractId,
  masternodeRewardSharesOwnerId,
  masternodeRewardSharesOwnerMasterPublicKey,
  masternodeRewardSharesOwnerSecondPublicKey,
  masternodeRewardSharesDocuments,
  gobytepayContractId,
  gobytepayOwnerId,
  gobytepayOwnerMasterPublicKey,
  gobytepayOwnerSecondPublicKey,
  gobytepayDocuments,
) {
  /**
   * @typedef {registerSystemDataContracts}
   *
   * @param {BaseLogger} contextLogger
   * @param {BlockInfo} blockInfo
   *
   * @return {Promise<void>}
   */
  async function registerSystemDataContracts(contextLogger, blockInfo) {
    contextLogger.debug('Registering Feature Flags data contract');
    contextLogger.trace({
      ownerId: featureFlagsOwnerId,
      contractId: featureFlagsContractId,
      masterPublicKey: featureFlagsOwnerMasterPublicKey,
      secondPublicKey: featureFlagsOwnerSecondPublicKey,
    });

    // Registering feature flags data contract
    await registerSystemDataContract(
      featureFlagsOwnerId,
      featureFlagsContractId,
      featureFlagsOwnerMasterPublicKey,
      featureFlagsOwnerSecondPublicKey,
      featureFlagsDocuments,
      blockInfo,
    );

    contextLogger.debug('Registering DPNS data contract');
    contextLogger.trace({
      ownerId: dpnsOwnerId,
      contractId: dpnsContractId,
      masterPublicKey: dpnsOwnerMasterPublicKey,
      secondPublicKey: dpnsOwnerSecondPublicKey,
    });

    // Registering DPNS data contract
    const dpnsContract = await registerSystemDataContract(
      dpnsOwnerId,
      dpnsContractId,
      dpnsOwnerMasterPublicKey,
      dpnsOwnerSecondPublicKey,
      dpnsDocuments,
      blockInfo,
    );

    await registerTopLevelDomain('gobyte', dpnsContract, dpnsOwnerId, blockInfo);

    contextLogger.debug('Registering Masternode Rewards data contract');
    contextLogger.trace({
      ownerId: masternodeRewardSharesOwnerId,
      contractId: masternodeRewardSharesContractId,
      masterPublicKey: masternodeRewardSharesOwnerMasterPublicKey,
      secondPublicKey: masternodeRewardSharesOwnerSecondPublicKey,
    });

    // Registering masternode reward sharing data contract
    await registerSystemDataContract(
      masternodeRewardSharesOwnerId,
      masternodeRewardSharesContractId,
      masternodeRewardSharesOwnerMasterPublicKey,
      masternodeRewardSharesOwnerSecondPublicKey,
      masternodeRewardSharesDocuments,
      blockInfo,
    );

    contextLogger.debug('Registering GoBytepay data contract');
    contextLogger.trace({
      ownerId: gobytepayOwnerId,
      contractId: gobytepayContractId,
      masterPublicKey: gobytepayOwnerMasterPublicKey,
      secondPublicKey: gobytepayOwnerSecondPublicKey,
    });

    // Registering masternode reward sharing data contract
    await registerSystemDataContract(
      gobytepayOwnerId,
      gobytepayContractId,
      gobytepayOwnerMasterPublicKey,
      gobytepayOwnerSecondPublicKey,
      gobytepayDocuments,
      blockInfo,
    );
  }

  return registerSystemDataContracts;
}

module.exports = registerSystemDataContractsFactory;
