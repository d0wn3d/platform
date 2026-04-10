#!/usr/bin/env bash

set -e

CONFIG_NAME="local"

FULL_PATH=$(realpath "$0")
DIR_PATH=$(dirname "$FULL_PATH")
ROOT_PATH=$(dirname "$DIR_PATH")
PACKAGES_PATH="$ROOT_PATH/packages"

DAPI_REPO_PATH="${PACKAGES_PATH}/dapi"
DRIVE_REPO_PATH="${PACKAGES_PATH}/js-drive"

# build Drive and DAPI from sources
yarn gobytemate config set --config=${CONFIG_NAME} platform.sourcePath "$ROOT_PATH"

# create tendergobyte blocks every 10s to speed up test suite
yarn gobytemate config set --config=${CONFIG_NAME} platform.drive.tendergobyte.consensus.createEmptyBlocksInterval "10s"

# collect drive logs for bench suite
yarn gobytemate config set --config=${CONFIG_NAME} platform.drive.abci.log.jsonFile.level "trace"
yarn gobytemate config set --config=${CONFIG_NAME} platform.drive.abci.log.jsonFile.path "${ROOT_PATH}/logs/drive.json"
