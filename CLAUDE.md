# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Test Commands

```bash
npm run build        # Build with tsup (outputs to dist/)
npm test             # Run tests in watch mode
npm run test:run     # Run tests once
npm run test:coverage # Run tests with coverage
npm run typecheck    # Type check without emit
npm run lint         # ESLint for src and tests
```

Run a single test file:
```bash
npx vitest run tests/resources/charge/pix.test.ts
```

Run tests matching a pattern:
```bash
npx vitest run -t "Pix"
```

## Architecture

This is a Node.js SDK client for the Kobana financial API (Brazilian payment platform supporting PIX and boleto).

### Core Patterns

**Two usage modes:**
- Global singleton: `Kobana.configure()` then `Kobana.charge.pix.create()`
- Multi-client: `new KobanaClient(options)` for multi-tenant applications

**Resource inheritance:** All resources extend `BaseResource` (`src/resources/base.ts`) which provides:
- Static methods: `create()`, `find()`, `all()`, `findBy()`, `findOrCreateBy()`
- Instance methods: `save()`, `update()`, `delete()`
- Connection binding via `withConnection()` pattern

**Key abstractions:**
- `Configuration` (`src/configuration.ts`): API token, environment (sandbox/production), version
- `Connection` (`src/resources/connection.ts`): Axios wrapper with automatic camelCase/snake_case conversion
- `BaseResource`: Active Record-style pattern with lazy connection binding

### Resource Structure

Resources are grouped by domain:
- `src/resources/charge/` - Payment charges (Pix, BankBillet)
- `src/resources/financial/` - Financial accounts (BankBilletAccount)

Each resource class:
1. Sets `static resourceEndpoint` for API path
2. Provides typed getters for attributes
3. May add domain-specific status methods (e.g., `isPaid()`, `isPending()`)

### Testing

Uses Vitest with Polly.js for HTTP recording. Integration tests record real API calls to `tests/recordings/`. Set `KOBANA_API_TOKEN` env var for recording new API interactions.

### Key Files

- `src/client.ts` - KobanaClient class and global Kobana singleton with lazy proxy pattern
- `src/resources/base.ts` - BaseResource with all CRUD operations
- `src/resources/connection.ts` - HTTP layer with snake_case conversion and error handling
- `src/errors.ts` - Error hierarchy (APIError, ValidationError, UnauthorizedError, etc.)
