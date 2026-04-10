const { Listr } = require('listr2');

const { Flags } = require('@oclif/core');

const ConfigBaseCommand = require('../../oclif/command/ConfigBaseCommand');
const MuteOneLineError = require('../../oclif/errors/MuteOneLineError');

const { NETWORK_LOCAL } = require('../../constants');

class MintCommand extends ConfigBaseCommand {
  /**
   * @param {Object} args
   * @param {Object} flags
   * @param {generateToAddressTask} generateToAddressTask
   * @param {Config} config
   * @return {Promise<void>}
   */
  async runWithDependencies(
    {
      amount,
    },
    {
      address,
      verbose: isVerbose,
    },
    generateToAddressTask,
    config,
  ) {
    const network = config.get('network');

    if (network !== NETWORK_LOCAL) {
      throw new Error('Only local network supports generation of gobyte');
    }

    const tasks = new Listr([
      {
        title: `Generate ${amount} gobyte to address`,
        task: () => generateToAddressTask(config, amount),
      },
    ],
    {
      renderer: isVerbose ? 'verbose' : 'default',
      rendererOptions: {
        showTimer: isVerbose,
        clearOutput: false,
        collapse: false,
        showSubtasks: true,
      },
    });

    try {
      await tasks.run({
        address,
        network,
      });
    } catch (e) {
      throw new MuteOneLineError(e);
    }
  }
}

MintCommand.description = `Mint gobyte
...
Mint specified amount of gobyte to a new address or specified one
`;

MintCommand.flags = {
  ...ConfigBaseCommand.flags,
  address: Flags.string({ char: 'a', description: 'recipient address instead of a new one', default: null }),
};

MintCommand.args = [{
  name: 'amount',
  required: true,
  description: 'amount of gobyte to be generated to address',
  parse: (input) => parseInt(input, 10),
}];

module.exports = MintCommand;
