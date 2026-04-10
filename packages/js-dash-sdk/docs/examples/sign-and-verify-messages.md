## Sign and verify messages

GoByte SDK exports the Message constructor inside the Core namespace `new GoByte.Core.Message`

```js
const GoByte = require('gobyte');

const mnemonic = '';

const client = new GoByte.Client({
  wallet: {
    mnemonic,
  },
});

async function signAndVerify() {
  const account = await client.wallet.getAccount();

  const pk = new GoByte.Core.PrivateKey();
  const message = new GoByte.Core.Message('hello, world');
  const signed = account.sign(message, pk);
  const verified = message.verify(pk.toAddress().toString(), signed.toString());
}
```
