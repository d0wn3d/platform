## DAPI-Client

[![NPM Version](https://img.shields.io/npm/v/@gobyteevo/dapi-client)](https://www.npmjs.com/package/@gobyteevo/dapi-client)
[![Build Status](https://github.com/gobyteevo/js-dapi-client/actions/workflows/test_and_release.yml/badge.svg)](https://github.com/gobyteevo/js-dapi-client/actions/workflows/test_and_release.yml)
[![Release Date](https://img.shields.io/github/release-date/gobyteevo/dapi-client)](https://github.com/gobyteevo/dapi-client/releases/latest)
[![standard-readme compliant](https://img.shields.io/badge/readme%20style-standard-brightgreen)](https://github.com/RichardLitt/standard-readme)

Client library used to access GoByte DAPI endpoints

This library enables HTTP-based interaction with the GoByte blockchain and GoByte
Platform via the decentralized API ([DAPI](https://github.com/gobyteevo/dapi))
hosted on GoByte masternodes.

 - `DAPI-Client` provides automatic server (masternode) discovery using either a default seed node or a user-supplied one
 - `DAPI-Client` maps to DAPI's [RPC](https://github.com/gobyteevo/dapi/tree/master/lib/rpcServer/commands) and [gRPC](https://github.com/gobyteevo/dapi/tree/master/lib/grpcServer/handlers) endpoints

### Install

### ES5/ES6 via NPM

In order to use this library in Node, you will need to add it to your project as a dependency.

Having [NodeJS](https://nodejs.org/) installed, just type in your terminal :

```sh
npm install @gobyteevo/dapi-client
```

### CDN Standalone

For browser usage, you can also directly rely on unpkg :

```
<script src="https://unpkg.com/@gobyteevo/dapi-client"></script>
```


## Licence

[MIT](https://github.com/gobyteevo/dapi-client/blob/master/LICENCE.md) © GoByte Core Group, Inc.
