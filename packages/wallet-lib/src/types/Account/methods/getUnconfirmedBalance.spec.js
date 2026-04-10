const { expect } = require('chai');
const getTotalBalance = require('./getTotalBalance');
const getConfirmedBalance = require('./getConfirmedBalance');
const getUnconfirmedBalance = require('./getUnconfirmedBalance');
const getFixtureHDAccountWithStorage = require("../../../../fixtures/wallets/apart-trip-dignity/getFixtureAccountWithStorage");

let mockedAccount;
describe('Account - getUnconfirmedBalance', function suite() {
  this.timeout(10000);
  before(() => {
    mockedAccount = getFixtureHDAccountWithStorage();
  });

  it('should correctly get the balance', () => {
    const balance = getTotalBalance.call(mockedAccount);
    expect(balance).to.equal(667198249);
  });

  it('should correctly get the balance confirmed only', () => {
    const balance = getConfirmedBalance.call(mockedAccount);
    expect(balance).to.equal(667198249);
  });

  // TODO: file looks like a complete duplicate of the getTotalBalance.spec.js
  // Should we actually mock and test unconfirmed balance?
  it('should correctly get the balance gobyte value instead of duff', () => {
    const balanceTotalGoByte = getTotalBalance.call(mockedAccount, false);
    const balanceUnconfGoByte = getUnconfirmedBalance.call(mockedAccount, false);
    const balanceConfGoByte = getConfirmedBalance.call(mockedAccount, false);

    expect(balanceTotalGoByte).to.equal(6.67198249);
    expect(balanceUnconfGoByte).to.equal(0);
    expect(balanceConfGoByte).to.equal(6.67198249);
  });
});
