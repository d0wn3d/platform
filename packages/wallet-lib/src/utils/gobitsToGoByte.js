const { GOBITS_PER_GOBYTE } = require('../CONSTANTS');

function gobitsToGoByte(gobits) {
  if (gobits === undefined || gobits.constructor.name !== Number.name) {
    throw new Error('Can only convert a number');
  }
  return gobits / GOBITS_PER_GOBYTE;
}
module.exports = gobitsToGoByte;
