const { startGoByteCore } = require('@gobyteevo/dp-services-ctl');
const SimplifiedMNListStore = require('@gobyteevo/gobytecore-lib/lib/deterministicmnlist/SimplifiedMNListStore');

const createTestDIContainer = require('../../../lib/test/createTestDIContainer');

describe('updateSimplifiedMasternodeListFactory', function main() {
  this.timeout(190000);

  let container;
  let gobyteCore;
  let gobyteCoreOptions;

  after(async () => {
    if (gobyteCore) {
      await gobyteCore.remove();
    }
  });

  afterEach(async () => {
    if (container) {
      await container.dispose();
    }
  });

  it('should wait until SML will be retrieved', async () => {
    gobyteCore = await startGoByteCore(gobyteCoreOptions);

    container = await createTestDIContainer(gobyteCore);

    const simplifiedMasternodeList = container.resolve('simplifiedMasternodeList');

    expect(simplifiedMasternodeList.getStore()).to.equal(undefined);

    const { result: randomAddress } = await gobyteCore.getApi().getNewAddress({ wallet: 'main' });

    await gobyteCore.getApi().generateToAddress(1000, randomAddress);

    const updateSimplifiedMasternodeList = container.resolve('updateSimplifiedMasternodeList');

    await updateSimplifiedMasternodeList(1000);

    expect(simplifiedMasternodeList.getStore())
      .to.be.an.instanceOf(SimplifiedMNListStore);
  });

  it('should update SML Store so other consumers can use it', async () => {
    gobyteCore = await startGoByteCore(gobyteCoreOptions);

    container = await createTestDIContainer(gobyteCore);

    // Create initial state
    const rsDrive = container.resolve('rsDrive');
    await rsDrive.createInitialStateStructure(false);

    const simplifiedMasternodeList = container.resolve('simplifiedMasternodeList');
    const updateSimplifiedMasternodeList = container.resolve('updateSimplifiedMasternodeList');
    const synchronizeMasternodeIdentities = container.resolve('synchronizeMasternodeIdentities');
    const smlMaxListsLimit = container.resolve('smlMaxListsLimit');

    const api = gobyteCore.getApi();
    const { result: randomAddress } = await api.getNewAddress({ wallet: 'main' });

    await api.generateToAddress(600, randomAddress);

    let blockNumber = 500;

    await updateSimplifiedMasternodeList(blockNumber);
    await synchronizeMasternodeIdentities(blockNumber);

    expect(simplifiedMasternodeList.getStore())
      .to.be.an.instanceOf(SimplifiedMNListStore);

    blockNumber += smlMaxListsLimit;

    await updateSimplifiedMasternodeList(blockNumber);
    await synchronizeMasternodeIdentities(blockNumber);

    expect(simplifiedMasternodeList.getStore())
      .to.be.an.instanceOf(SimplifiedMNListStore);

    blockNumber += smlMaxListsLimit;

    await updateSimplifiedMasternodeList(blockNumber);
    await synchronizeMasternodeIdentities(blockNumber);

    expect(simplifiedMasternodeList.getStore())
      .to.be.an.instanceOf(SimplifiedMNListStore);
  });
});
