# GoByte SDK

[![NPM Version](https://img.shields.io/npm/v/gobyte)](https://www.npmjs.org/package/gobyte)
[![Release Packages](https://github.com/gobytepay/platform/actions/workflows/release.yml/badge.svg)](https://github.com/gobytepay/platform/actions/workflows/release.yml)
[![Release Date](https://img.shields.io/github/release-date/gobytepay/platform)](https://github.com/gobytepay/platform/releases/latest)
[![standard-readme compliant](https://img.shields.io/badge/readme%20style-standard-brightgreen)](https://github.com/RichardLitt/standard-readme)

GoByte library for JavaScript/TypeScript ecosystem (Wallet, DAPI, Primitives, BLS, ...)

GoByte library provides access via [DAPI](https://gobyteplatform.readme.io/docs/explanation-dapi) to use both the GoByte Core network and GoByte Platform on [supported networks](https://github.com/gobytepay/platform/#supported-networks). The GoByte Core network can be used to broadcast and receive payments. GoByte Platform can be used to manage identities, register data contracts for applications, and submit or retrieve application data via documents.

## Install

### From NPM
In order to use this library, you will need to add our [NPM package](https://www.npmjs.com/gobyte) to your project.

Having [NodeJS](https://nodejs.org/) installed, just type:

```bash
npm install gobyte
```

### From unpkg
```html
<script src="https://unpkg.com/gobyte"></script>
```

### Usage examples

- [Generate a mnemonic](examples/generate-a-new-mnemonic.md)
- [Receive money and display balance](examples/receive-money-and-check-balance.md)
- [Pay to another address](examples/pay-to-another-address.md)
- [Use another BIP44 account](examples/use-different-account.md)

### GoByte Platform Tutorials

See the [Tutorial section](https://gobyteplatform.readme.io/docs/tutorials-introduction) of the GoByte Platform documentation for examples.

## Licence

[MIT](https://github.com/gobyteevo/gobytejs/blob/master/LICENCE.md) © GoByte Core Group, Inc.
