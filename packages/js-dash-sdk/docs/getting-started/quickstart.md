# Quick start

In order to use this library, you will need to add our [NPM package](https://www.npmjs.com/gobyte) to your project.

Having [NodeJS](https://nodejs.org/) installed, just type :

```bash
npm install gobyte
```

## Initialization

Let's create a GoByte SDK client instance specifying both our mnemonic and the schema we wish to work with.

```js
const GoByte = require('gobyte');
const opts = {
  wallet: {
    mnemonic: "arena light cheap control apple buffalo indicate rare motor valid accident isolate",
  },
};
const client = new GoByte.Client(opts);
client.wallet.getAccount().then(async (account) => {
  // Do something
})
```

Quick note:
If no `mnemonic` is provided or `mnemonic: null` is passed inside the `wallet` option, a new mnemonic will be generated.


## Make a payment

```js
client.wallet.getAccount().then(async (account) => {
  const transaction = account.createTransaction({
    recipient: 'yixnmigzC236WmTXp9SBZ42csyp9By6Hw8',
    amount: 0.12,
  });
  await account.broadcastTransaction(transaction);
});
```

## Interact with GoByte Platform

See the [Tutorial section](https://gobyteplatform.readme.io/docs/tutorials-introduction) of the GoByte Platform documentation for examples.
