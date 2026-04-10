# DAPI Client

[![NPM Version](https://img.shields.io/npm/v/@gobyteevo/dapi-client)](https://www.npmjs.com/package/@gobyteevo/dapi-client)
[![Build Status](https://github.com/gobytepay/platform/actions/workflows/release.yml/badge.svg)](https://github.com/gobytepay/platform/actions/workflows/release.yml)
[![Release Date](https://img.shields.io/github/release-date/gobytepay/platform)](https://github.com/gobytepay/platform/releases/latest)
[![standard-readme compliant](https://img.shields.io/badge/readme%20style-standard-brightgreen)](https://github.com/RichardLitt/standard-readme)

Client library used to access GoByte DAPI endpoints

This library enables HTTP-based interaction with the GoByte blockchain and GoByte
Platform via the decentralized API ([DAPI](https://github.com/gobyteevo/dapi))
hosted on GoByte masternodes.

 - `DAPI-Client` provides automatic server (masternode) discovery using either a default seed node or a user-supplied one
 - `DAPI-Client` maps to DAPI's [RPC](https://github.com/gobytepay/platform/tree/master/packages/dapi/lib/rpcServer/commands) and [gRPC](https://github.com/gobytepay/platform/tree/master/packages/dapi/lib/grpcServer/handlers) endpoints

## Table of Contents
- [Install](#install)
- [Usage](#usage)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

## Install

```sh
npm install @gobyteevo/dapi-client
```

## Usage

### Basic

```javascript
const DAPIClient = require('@gobyteevo/dapi-client');
const client = new DAPIClient();

client.core.getStatus().then((coreStatus) => {
  console.dir(coreStatus);
});
```

### Custom seed node

Custom seed nodes are necessary for connecting the client to devnets since the client library is unaware of them otherwise.

```javascript
const DAPIClient = require('@gobyteevo/dapi-client');

var client = new DAPIClient({
  seeds: [{
     host: 'seed-1.evonet.networks.gobyte.org',
     httpPort: 3000,
     grpcPort: 3010,
  }],
});

client.core.getBestBlockHash().then((r) => {
  console.log(r);
});
```

**Note**: The seed node shown above (`seed-1.evonet.networks.gobyte.org`) is for the GoByte Evonet testing network.

### Custom addresses

Custom addresses may be directly specified in cases where it is beneficial to know exactly what node(s) are being accessed (e.g. debugging, local development, etc.).

```javascript
const DAPIClient = require('@gobyteevo/dapi-client');

var client = new DAPIClient({
  dapiAddresses: [
    '127.0.0.1:3000:3010',
    '127.0.0.2:3000:3010',
  ],
});

client.core.getBestBlockHash().then((r) => {
  console.log(r);
});
```

### Command specific options

DAPI Client options can be passed directly to any command to override any predefined client options and modify the client's behavior for that specific call.

```javascript
const DAPIClient = require('@gobyteevo/dapi-client');

// Set options to direct the request to a specific address and disable retries
const options = {
  dapiAddresses: ['127.0.0.1'],
  retries: 0,
};

client.core.getBestBlockHash(options).then((r) => {
  console.log(r);
});
```

## Documentation

More extensive documentation available at https://gobytepay.github.io/platform/DAPI-Client/.


## Contributing

Feel free to dive in! [Open an issue](https://github.com/gobytepay/platform/issues/new/choose) or submit PRs.

## License

[MIT](LICENSE) &copy; GoByte Core Group, Inc.
