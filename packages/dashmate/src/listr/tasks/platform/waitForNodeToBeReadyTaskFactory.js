const { Listr } = require('listr2');
const wait = require('../../../util/wait');

/**
 *
 * @param {createTendergobyteRpcClient} createTendergobyteRpcClient
 * @return {waitForNodeToBeReadyTask}
 */
function waitForNodeToBeReadyTaskFactory(
  createTendergobyteRpcClient,
) {
  /**
   * @typedef waitForNodeToBeReadyTask
   * @param {Config} config
   * @return {Promise<void>}
   */
  async function waitForNodeToBeReadyTask(config) {
    return new Listr([
      {
        title: `Wait for node ${config.getName()} to be ready`,
        task: async () => {
          const port = config.get('platform.drive.tendergobyte.rpc.port');

          const tendergobyteRpcClient = createTendergobyteRpcClient({ port });

          let success = false;
          do {
            const response = await tendergobyteRpcClient.request('status', {}).catch(() => {});

            if (response) {
              success = !response.result.sync_info.catching_up;
            }

            if (!success) {
              await wait(500);
            }
          } while (!success);
        },
      },
    ]);
  }

  return waitForNodeToBeReadyTask;
}

module.exports = waitForNodeToBeReadyTaskFactory;
