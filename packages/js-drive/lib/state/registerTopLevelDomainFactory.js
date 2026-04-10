/**
 * @param {GoBytePlatformProtocol} dpp
 * @param {DocumentRepository} documentRepository
 * @param {Identifier} gobyteDomainDocumentId
 * @param {Buffer} gobytePreorderSalt
 *
 * @return {registerTopLevelDomain}
 */
function registerTopLevelDomainFactory(
  dpp,
  documentRepository,
  // gobytePreorderDocumentId,
  gobyteDomainDocumentId,
  gobytePreorderSalt,
) {
  /**
   * @typedef registerTopLevelDomain
   *
   * @param {string} name
   * @param {DataContract} dataContract
   * @param {Identifier} ownerId
   * @param {BlockInfo} blockInfo
   *
   * @return {Promise<void>}
   */
  async function registerTopLevelDomain(name, dataContract, ownerId, blockInfo) {
    const normalizedParentDomainName = '';
    const normalizedLabel = name.toLowerCase();

    const domainDocument = await dpp.document.create(
      dataContract,
      ownerId,
      'domain',
      {
        label: name,
        normalizedLabel,
        normalizedParentDomainName,
        preorderSalt: gobytePreorderSalt,
        records: {
          gobyteAliasIdentityId: ownerId,
        },
        subdomainRules: {
          allowSubdomains: true,
        },
      },
    );

    domainDocument.id = gobyteDomainDocumentId;
    domainDocument.createdAt = new Date(blockInfo.timeMs);

    await documentRepository.create(domainDocument, blockInfo, {
      useTransaction: true,
    });
  }

  return registerTopLevelDomain;
}

module.exports = registerTopLevelDomainFactory;
