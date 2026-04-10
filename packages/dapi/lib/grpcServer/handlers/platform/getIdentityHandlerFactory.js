const {
  server: {
    error: {
      InvalidArgumentGrpcError,
    },
  },
} = require('@gobyteevo/grpc-common');

const {
  v0: {
    GetIdentityResponse,
  },
} = require('@gobyteevo/dapi-grpc');

/**
 * @param {DriveClient} driveClient
 *
 * @returns {getIdentityHandler}
 */
function getIdentityHandlerFactory(driveClient) {
  /**
   * @typedef getIdentityHandler
   *
   * @param {Object} call
   *
   * @return {Promise<GetIdentityResponse>}
   */
  async function getIdentityHandler(call) {
    const { request } = call;

    const id = request.getId();

    if (!id) {
      throw new InvalidArgumentGrpcError('id is not specified');
    }

    const prove = request.getProve();

    const identityResponseBuffer = await driveClient
      .fetchIdentity(Buffer.from(id), prove);

    return GetIdentityResponse.deserializeBinary(identityResponseBuffer);
  }

  return getIdentityHandler;
}

module.exports = getIdentityHandlerFactory;
