## new GoBytePlatformProtocol(options)

**Description**: Instantiate GoBytePlatformProtocol.

**Parameters**:

| parameters                                                | type               | required | Description                                            |
|-----------------------------------------------------------|--------------------|----------| -------------------------------------------------------|
| **options**                                               | Object             | no       |                                                        |
| **options.stateRepository**                               | StateRepository    | no       |                                                        |
| **options.jsonSchemaValidator**                           | JsonSchemaValidator| no       |                                                        |

**Returns**: {GoBytePlatformProtocol}

**Notes**: DPP will provide multiples facades:

- [dpp.dataContract](dataContract.md)
- [dpp.document](document.md)
- [dpp.identity](identity.md)
- [dpp.stateTransition](stateTransition.md)

## .getJsonSchemaValidator()

**Description**: Return JSON Schema Validator

**Parameters**: None

**Returns**: {JsonSchemaValidator}

## .getStateRepository()

**Description**: Return State Repository

**Parameters**: None

**Returns**: {StateRepository}

