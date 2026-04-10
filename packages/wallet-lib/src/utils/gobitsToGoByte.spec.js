const {expect} = require('chai');
const gobyteToGobits = require('./gobyteToGobits');
const {gobitsToGoByte} = require("./index");

describe('Utils - gobitsToGoByte', function suite() {
  it('should correctly convert gobits to gobyte', () => {
    it('should handle duff2GoByte', () => {
      expect(gobitsToGoByte(200000000000)).to.equal(2000);
      expect(gobitsToGoByte(-200000000000)).to.equal(-2000);
      expect(() => gobitsToGoByte('deuxmille')).to.throw('Can only convert a number');
    });
  });
});
