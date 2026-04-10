In order to use GoByte SDK with TypeScript.

Create an index.ts file

```js
import GoByte from 'gobyte';
const clientOpts = {
  wallet: {
    mnemonic: null, // Will generate a new address, you should keep it.
  },
};
const client = new GoByte.Client(clientOpts);

const initializeAccount = async () => {
  const account = await client.wallet.getAccount();
  const balance = account.getTotalBalance();
  console.log(`Account balance: ${balance}`)
}
```

Have a following `tsconfig.json` file

```json
{
  "compilerOptions": {
    "module": "commonjs",
    "moduleResolution": "node",
    "esModuleInterop": true
  }
}
```

**Compile:** `tsc -p tsconfig.json`
**Run:** `node index.js`
