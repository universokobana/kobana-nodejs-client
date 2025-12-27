# Kobana Node.js SDK - Development Planning

## Overview

This document outlines the development plan for a Node.js/TypeScript SDK client for the Kobana API, based on the existing Ruby SDK patterns and the official API documentation.

## Project Structure

```
kobana-nodejs-client/
├── src/
│   ├── index.ts                    # Main entry point
│   ├── client.ts                   # Client class
│   ├── configuration.ts            # Configuration management
│   ├── errors.ts                   # Error classes
│   ├── types/
│   │   ├── index.ts                # Type exports
│   │   ├── configuration.ts        # Configuration types
│   │   ├── resources.ts            # Resource types
│   │   └── api.ts                  # API response types
│   ├── resources/
│   │   ├── base.ts                 # Base resource class
│   │   ├── connection.ts           # HTTP connection handling
│   │   ├── operations.ts           # CRUD operations mixin
│   │   ├── charge/
│   │   │   ├── index.ts            # Charge module exports
│   │   │   ├── pix.ts              # PIX charge resource
│   │   │   └── bank-billet.ts      # Bank billet resource
│   │   ├── financial/
│   │   │   ├── index.ts            # Financial module exports
│   │   │   └── account.ts          # Account resource
│   │   └── admin/
│   │       ├── index.ts            # Admin module exports
│   │       └── subaccount.ts       # Subaccount resource
│   └── utils/
│       ├── string.ts               # String utilities
│       └── object.ts               # Object utilities
├── tests/
│   ├── setup.ts                    # Test setup with Polly.js
│   ├── client.test.ts              # Client tests
│   ├── configuration.test.ts       # Configuration tests
│   ├── resources/
│   │   ├── charge/
│   │   │   ├── pix.test.ts         # PIX tests
│   │   │   └── bank-billet.test.ts # Bank billet tests
│   │   └── financial/
│   │       └── account.test.ts     # Account tests
│   └── recordings/                  # Polly.js recordings
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore patterns
├── package.json                    # Package configuration
├── tsconfig.json                   # TypeScript configuration
├── vitest.config.ts                # Vitest configuration
└── README.md                       # Documentation
```

## Dependencies

### Production Dependencies
- **axios**: HTTP client for API requests
- **dotenv**: Environment variable management (for development)

### Development Dependencies
- **typescript**: TypeScript compiler
- **vitest**: Testing framework
- **@pollyjs/core**: HTTP recording/playback
- **@pollyjs/adapter-node-http**: Node.js HTTP adapter for Polly.js
- **@pollyjs/persister-fs**: File system persister for recordings
- **@types/node**: Node.js type definitions
- **tsup**: TypeScript bundler

## Core Components

### 1. Configuration

```typescript
interface KobanaConfiguration {
  apiToken: string;
  environment: 'sandbox' | 'production';
  apiVersion: 'v1' | 'v2';
  customHeaders: Record<string, string>;
  debug: boolean;
}
```

**Base URLs:**
- Sandbox: `https://api-sandbox.kobana.com.br`
- Production: `https://api.kobana.com.br`

### 2. Client

The client class provides:
- Global configuration (singleton pattern)
- Multi-client support (per-instance configuration)
- Lazy-loaded resource accessors (charge, financial, admin)

```typescript
// Global configuration
Kobana.configure({
  apiToken: 'TOKEN',
  environment: 'sandbox'
});

// Multi-client
const client = new KobanaClient({
  apiToken: 'TOKEN',
  environment: 'sandbox'
});

const pix = await client.charge.pix.create({ ... });
```

### 3. Resource Base Class

All resources inherit from a base class that provides:
- Attribute management with dynamic accessors
- URI generation based on resource endpoint
- State tracking (newRecord, created, updated)
- Error handling

### 4. Operations Mixin

CRUD operations available on all resources:
- `create(attributes)`: POST new resource
- `find(id)`: GET single resource
- `all(params)`: GET list with pagination/filters
- `save()`: POST or PUT based on state
- `update(attributes)`: PUT existing resource
- `delete()`: DELETE resource
- `findBy(params)`: Find by query parameters
- `findOrCreateBy(params, attributes)`: Find or create

### 5. Error Classes

```typescript
class KobanaError extends Error {}
class ConfigurationError extends KobanaError {}
class ConnectionError extends KobanaError {}
class ResourceNotFoundError extends KobanaError {}
class UnauthorizedError extends KobanaError {}
class ValidationError extends KobanaError {}
class APIError extends KobanaError {
  status: number;
  responseBody: unknown;
  errors: string[];
}
```

## API Resources

### Charge Resources

#### PIX (`/v2/charge/pix`)
- Create PIX charges
- List PIX charges
- Find PIX charge by ID
- Cancel PIX charge

#### Bank Billet (`/v1/bank_billets`)
- Create bank billets
- List bank billets with filters
- Find bank billet by ID
- Cancel bank billet

### Financial Resources

#### Bank Billet Account (`/v1/bank_billet_accounts`)
- Create billing wallet
- List billing wallets
- Find wallet by ID
- Update wallet
- Request homologation
- Validate/homologate wallet
- Set as default

## Testing Strategy

### Unit Tests with Vitest
- Test all resource operations
- Test configuration management
- Test error handling
- Test utility functions

### HTTP Recording with Polly.js
- Record real API interactions in sandbox
- Replay recordings in CI/CD
- Avoid exposing real tokens in recordings

### Test Environment Setup
```typescript
// tests/setup.ts
import { Polly } from '@pollyjs/core';
import NodeHttpAdapter from '@pollyjs/adapter-node-http';
import FSPersister from '@pollyjs/persister-fs';

Polly.register(NodeHttpAdapter);
Polly.register(FSPersister);
```

## Implementation Order

1. **Phase 1: Core Infrastructure**
   - Project setup (package.json, tsconfig.json, vitest.config.ts)
   - Configuration class
   - Error classes
   - HTTP connection with Axios
   - Base resource class

2. **Phase 2: Resources**
   - Operations mixin
   - Charge/PIX resource
   - Charge/BankBillet resource
   - Financial/Account resource

3. **Phase 3: Testing**
   - Setup Polly.js for recording
   - Write unit tests for all resources
   - Record real API interactions

4. **Phase 4: Documentation**
   - README with usage examples
   - API documentation comments

## Security Considerations

- Never commit API tokens to repository
- Use .env for local development
- Redact tokens in configuration inspect/toString
- Sanitize recordings before committing

## Build Output

The SDK will be built for:
- CommonJS (for Node.js require)
- ESM (for modern imports)
- Type definitions (.d.ts)
