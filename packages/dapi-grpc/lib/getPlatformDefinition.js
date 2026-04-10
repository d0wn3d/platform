const path = require('path');

const { loadPackageDefinition } = require('@gobyteevo/grpc-common');

function getPlatformDefinition(version) {
  const protoPath = path.join(__dirname, `../protos/platform/v${version}/platform.proto`);

  return loadPackageDefinition(protoPath, `org.gobyte.platform.dapi.v${version}.Platform`);
}

module.exports = getPlatformDefinition;
