const { WritableStream } = require('memory-streams');

/**
 *
 * @param {DockerCompose} dockerCompose
 * @param {Docker} docker
 * @param {dockerPull} dockerPull
 * @return {initializeTendergobyteNode}
 */
function initializeTendergobyteNodeFactory(dockerCompose, docker, dockerPull) {
  /**
   * @typedef {initializeTendergobyteNode}
   * @param {Config} config
   * @return {Promise<Object>}
   */
  async function initializeTendergobyteNode(config) {
    if (await dockerCompose.isServiceRunning(config.toEnvs(), 'drive_tendergobyte')) {
      throw new Error('Can\'t initialize Tendergobyte. Already running.');
    }

    const { COMPOSE_PROJECT_NAME: composeProjectName } = config.toEnvs();
    const volumeName = 'drive_tendergobyte';
    const volumeNameFullName = `${composeProjectName}_${volumeName}`;

    const volume = docker.getVolume(volumeNameFullName);

    const isVolumeDefined = await volume.inspect()
      .then(() => true)
      .catch(() => false);

    if (!isVolumeDefined) {
      // Create volume with tendergobyte data
      await docker.createVolume({
        Name: volumeNameFullName,
        Labels: {
          'com.docker.compose.project': composeProjectName,
          'com.docker.compose.version': '1.27.4',
          'com.docker.compose.volume': volumeName,
        },
      });
    }

    // Initialize Tendergobyte

    const tendergobyteImage = config.get('platform.drive.tendergobyte.docker.image', true);

    await dockerPull(tendergobyteImage);

    const writableStream = new WritableStream();

    const command = [
      '/usr/bin/tendergobyte init validator> /dev/null',
      'echo "["',
      'cat $TMHOME/config/node_key.json',
      'echo ","',
      'cat $TMHOME/config/genesis.json',
      'echo ",\\""',
      '/usr/bin/tendergobyte show-node-id',
      'echo "\\""',
      'echo "]"',
      'rm -rf $TMHOME/config',
    ].join('&&');

    const [result] = await docker.run(
      tendergobyteImage,
      [],
      writableStream,
      {
        Entrypoint: ['sh', '-c', command],
        HostConfig: {
          AutoRemove: true,
          Binds: [`${volumeNameFullName}:/tendergobyte`],
        },
      },
    );

    if (result.StatusCode !== 0) {
      let message = writableStream.toString();

      if (result.StatusCode === 1 && message === '') {
        message = 'already initialized. Please reset node data';
      }

      throw new Error(`Can't initialize tendergobyte: ${message}`);
    }

    let stringifiedJSON = writableStream.toString();
    stringifiedJSON = stringifiedJSON.split('module=main').slice(-1).pop().replace(/\r\n/g, '');

    return JSON.parse(stringifiedJSON);
  }

  return initializeTendergobyteNode;
}

module.exports = initializeTendergobyteNodeFactory;
