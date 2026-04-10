const { GOBITS_PER_GOBYTE } = require('../CONSTANTS');

function gobyteToGobits(gobyte) {
  if (gobyte === undefined || gobyte.constructor.name !== Number.name) {
    throw new Error('Can only convert a number');
  }
  return parseInt((gobyte * GOBITS_PER_GOBYTE).toFixed(0), 10);
}
module.exports = gobyteToGobits;
