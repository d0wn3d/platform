const { Listr } = require('listr2');

/**
 * @param {tendergobyteInitTask} tendergobyteInitTask
 * @param {renderServiceTemplates} renderServiceTemplates
 * @param {writeServiceConfigs} writeServiceConfigs
 * @return {configureTendergobyteTask}
 */
function configureTendergobyteTaskFactory(
  tendergobyteInitTask,
  renderServiceTemplates,
  writeServiceConfigs,
) {
  /**
   * @typedef {configureTendergobyteTask}
   * @param {Config[]} configGroup
   * @return {Listr}
   */
  function configureTendergobyteTask(configGroup) {
    return new Listr([
      {
        task: async (ctx) => {
          const platformConfigs = configGroup.filter((config) => config.has('platform'));

          const subTasks = platformConfigs.map((config) => ({
            title: `Initialize ${config.getName()} Tendergobyte`,
            task: () => tendergobyteInitTask(config),
          }));

          // Interconnect Tendergobyte nodes
          subTasks.push({
            task: async () => {
              const randomChainIdPart = Math.floor(Math.random() * 60) + 1;
              const chainId = `gobyte_masternode_local_${randomChainIdPart}`;

              const genesisTime = platformConfigs[0].get('platform.drive.tendergobyte.genesis.genesis_time');

              platformConfigs.forEach((config, index) => {
                config.set('platform.drive.tendergobyte.genesis.genesis_time', genesisTime);
                config.set('platform.drive.tendergobyte.genesis.chain_id', chainId);
                config.set(
                  'platform.drive.tendergobyte.genesis.initial_core_chain_locked_height',
                  ctx.initialCoreChainLockedHeight,
                );

                const p2pPeers = platformConfigs
                  .filter((_, i) => i !== index)
                  .map((innerConfig) => {
                    const nodeId = innerConfig.get('platform.drive.tendergobyte.nodeId');
                    const port = innerConfig.get('platform.drive.tendergobyte.p2p.port');

                    return {
                      id: nodeId,
                      host: config.get('externalIp'),
                      port,
                    };
                  });

                config.set('platform.drive.tendergobyte.p2p.persistentPeers', p2pPeers);

                config.set(
                  'platform.drive.tendergobyte.genesis.quorum_type',
                  config.get('platform.drive.abci.validatorSet.llmqType').toString(),
                );

                config.set('platform.drive.tendergobyte.genesis.quorum_hash', Buffer.alloc(20).toString('hex'));

                const configFiles = renderServiceTemplates(config);
                writeServiceConfigs(config.getName(), configFiles);
              });
            },
          });

          return new Listr(subTasks);
        },
      },
    ]);
  }

  return configureTendergobyteTask;
}

module.exports = configureTendergobyteTaskFactory;
