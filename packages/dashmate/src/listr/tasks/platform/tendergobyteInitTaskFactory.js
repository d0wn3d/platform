const { Listr } = require('listr2');

/**
 * @param {initializeTendergobyteNode} initializeTendergobyteNode
 * @param {Docker} docker
 * @return {tendergobyteInitTask}
 */
function tendergobyteInitTaskFactory(
  initializeTendergobyteNode,
  docker,
) {
  /**
   * @typedef {tendergobyteInitTask}
   * @param {Config} config
   * @return {Listr}
   */
  function tendergobyteInitTask(
    config,
  ) {
    return new Listr([
      {
        title: 'Generate node keys and data',
        task: async (ctx, task) => {
          const isNodeKeyPresent = Object.keys(config.get('platform.drive.tendergobyte.nodeKey')).length !== 0;
          const isGenesisPresent = Object.keys(config.get('platform.drive.tendergobyte.genesis')).length !== 0;

          const { Volumes: existingVolumes } = await docker.listVolumes();
          const { COMPOSE_PROJECT_NAME: composeProjectName } = config.toEnvs();
          const isDataVolumePresent = existingVolumes.find((v) => v.Name === `${composeProjectName}_drive_tendergobyte`);

          if (isNodeKeyPresent && isGenesisPresent && isDataVolumePresent) {
            task.skip('Node already initialized');

            return;
          }

          const [nodeKey, genesis, nodeId] = await initializeTendergobyteNode(config);

          config.set('platform.drive.tendergobyte.nodeId', nodeId);

          if (!isNodeKeyPresent) {
            config.set('platform.drive.tendergobyte.nodeKey', nodeKey);
          }

          if (!isGenesisPresent) {
            config.set('platform.drive.tendergobyte.genesis', genesis);
          }
        },
      },
    ]);
  }

  return tendergobyteInitTask;
}

module.exports = tendergobyteInitTaskFactory;
