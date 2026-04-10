const { startGoByteCore } = require('@gobyteevo/dp-services-ctl');

const createTestDIContainer = require('../../../lib/test/createTestDIContainer');

describe('waitForCoreSyncFactory', function main() {
  this.timeout(90000);

  let firstGoByteCore;
  let secondGoByteCore;
  let container;
  let waitForCoreSync;

  after(async () => {
    if (firstGoByteCore) {
      await firstGoByteCore.remove();
    }

    if (secondGoByteCore) {
      await secondGoByteCore.remove();
    }
  });

  afterEach(async () => {
    if (container) {
      await container.dispose();
    }
  });

  it('should wait until GoByte Core in regtest mode with peers is synced', async () => {
    firstGoByteCore = await startGoByteCore();
    const { result: randomAddress } = await firstGoByteCore.getApi().getNewAddress({ wallet: 'main' });
    await firstGoByteCore.getApi().generateToAddress(1000, randomAddress);

    secondGoByteCore = await startGoByteCore();
    await secondGoByteCore.connect(firstGoByteCore);

    container = await createTestDIContainer(secondGoByteCore);
    waitForCoreSync = container.resolve('waitForCoreSync');

    await waitForCoreSync(() => {});

    const secondApi = secondGoByteCore.getApi();

    const {
      result: {
        blocks: currentBlockHeight,
        headers: currentHeadersNumber,
      },
    } = await secondApi.getBlockchainInfo();

    expect(currentHeadersNumber).to.equal(1000);
    expect(currentBlockHeight).to.equal(1000);
  });
});
