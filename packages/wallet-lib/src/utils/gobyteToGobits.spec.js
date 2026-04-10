const {expect} = require('chai');
const gobyteToGobits = require('./gobyteToGobits');
const {gobitsToGoByte} = require("./index");

describe('Utils - gobyteToGobits', function suite() {
  it('should correctly convert gobyte to gobits', () => {
    const results = [
      gobyteToGobits(1),
      gobyteToGobits(-1),
      gobyteToGobits(0.1),
      gobyteToGobits(0.01),
      gobyteToGobits(0.00000001),
      gobyteToGobits(0.000000001),
      gobyteToGobits(-0.000000001),
      gobyteToGobits(-12345678.9876543210),
    ]
    const expectedResults = [
      100000000,
      -100000000,
      10000000,
      1000000,
      1,
      0,
      -0,
      -1234567898765432
    ]
    results.forEach((result, resultIndex) => {
      expect(results[resultIndex]).to.equal(expectedResults[resultIndex]);
    })
    expect(() => gobyteToGobits('deuxmille')).to.throw('Can only convert a number');
  });
});
