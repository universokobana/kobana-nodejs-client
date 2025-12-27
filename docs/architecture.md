# Kobana Node.js SDK - Architecture

## Class Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                           KobanaClient                               │
├─────────────────────────────────────────────────────────────────────┤
│ - configuration: Configuration                                      │
│ - _charge: ResourceProxy<ChargeModule>                              │
│ - _financial: ResourceProxy<FinancialModule>                        │
│ - _admin: ResourceProxy<AdminModule>                                │
├─────────────────────────────────────────────────────────────────────┤
│ + constructor(options: ClientOptions)                               │
│ + configure(options: Partial<Configuration>): void                  │
│ + get charge(): ChargeProxy                                         │
│ + get financial(): FinancialProxy                                   │
│ + get admin(): AdminProxy                                           │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ uses
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          Configuration                               │
├─────────────────────────────────────────────────────────────────────┤
│ + apiToken: string                                                  │
│ + environment: 'sandbox' | 'production'                             │
│ + apiVersion: 'v1' | 'v2'                                           │
│ + customHeaders: Record<string, string>                             │
│ + debug: boolean                                                    │
├─────────────────────────────────────────────────────────────────────┤
│ + getBaseUrl(): string                                              │
│ + getHeaders(): Record<string, string>                              │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                        ResourceProxy<T>                              │
├─────────────────────────────────────────────────────────────────────┤
│ - client: KobanaClient                                              │
│ - module: T                                                         │
├─────────────────────────────────────────────────────────────────────┤
│ + getResource(name: string): Resource                               │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ creates
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          BaseResource                                │
├─────────────────────────────────────────────────────────────────────┤
│ # client: KobanaClient                                              │
│ # attributes: Record<string, unknown>                               │
│ # errors: string[]                                                  │
│ # _created: boolean                                                 │
│ # _updated: boolean                                                 │
│ + static resourceEndpoint: string                                   │
├─────────────────────────────────────────────────────────────────────┤
│ + constructor(attributes: Record<string, unknown>)                  │
│ + get(key: string): unknown                                         │
│ + set(key: string, value: unknown): void                            │
│ + isNewRecord(): boolean                                            │
│ + isCreated(): boolean                                              │
│ + isUpdated(): boolean                                              │
│ + isValid(): boolean                                                │
│ + getUri(): string                                                  │
│ + static getUri(attributes): string                                 │
│ # static withClient(client: KobanaClient): typeof BaseResource      │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ uses (mixin)
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          Operations                                  │
├─────────────────────────────────────────────────────────────────────┤
│ + static create<T>(attributes): Promise<T>                          │
│ + static find<T>(id: string, params?): Promise<T | null>            │
│ + static all<T>(params?): Promise<T[]>                              │
│ + static findBy<T>(params): Promise<T | null>                       │
│ + static findOrCreateBy<T>(params, attributes): Promise<T>          │
│ + save(): Promise<this>                                             │
│ + update(attributes): Promise<this>                                 │
│ + delete(): Promise<boolean>                                        │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ uses
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          Connection                                  │
├─────────────────────────────────────────────────────────────────────┤
│ - client: KobanaClient                                              │
│ - axiosInstance: AxiosInstance                                      │
├─────────────────────────────────────────────────────────────────────┤
│ + request<T>(method, url, data?, options?): Promise<ApiResponse<T>> │
│ + get<T>(url, params?): Promise<ApiResponse<T>>                     │
│ + post<T>(url, data?): Promise<ApiResponse<T>>                      │
│ + put<T>(url, data?): Promise<ApiResponse<T>>                       │
│ + delete<T>(url): Promise<ApiResponse<T>>                           │
│ - getHeaders(): Record<string, string>                              │
│ - parseResponse(response): ApiResponse                              │
│ - handleError(error): never                                         │
└─────────────────────────────────────────────────────────────────────┘
```

## Resource Inheritance

```
BaseResource (with Operations mixin)
    │
    ├── Charge
    │   ├── Pix
    │   └── BankBillet
    │
    ├── Financial
    │   └── BankBilletAccount
    │
    └── Admin
        └── Subaccount
```

## Error Hierarchy

```
Error (built-in)
    │
    └── KobanaError
            │
            ├── ConfigurationError
            ├── ConnectionError
            ├── ResourceNotFoundError
            ├── UnauthorizedError
            ├── ValidationError
            └── APIError
                    │
                    ├── status: number
                    ├── responseBody: unknown
                    └── errors: string[]
```

## Request Flow

```
┌─────────┐     ┌─────────────┐     ┌────────────┐     ┌─────────────┐
│  User   │────▶│   Client    │────▶│  Resource  │────▶│ Connection  │
│  Code   │     │             │     │            │     │             │
└─────────┘     └─────────────┘     └────────────┘     └──────┬──────┘
                                                               │
                                                               ▼
                                                        ┌─────────────┐
                                                        │    Axios    │
                                                        └──────┬──────┘
                                                               │
                                                               ▼
                                                        ┌─────────────┐
                                                        │  Kobana API │
                                                        └──────┬──────┘
                                                               │
                      ┌────────────────────────────────────────┘
                      ▼
               ┌─────────────┐     ┌────────────┐     ┌─────────────┐
               │ Connection  │────▶│  Resource  │────▶│    User     │
               │  (parse)    │     │ (instance) │     │    Code     │
               └─────────────┘     └────────────┘     └─────────────┘
```

## Configuration Flow

```
1. Global Configuration (Singleton)
   ┌────────────────────────────────────────┐
   │  import { Kobana } from 'kobana';      │
   │                                        │
   │  Kobana.configure({                    │
   │    apiToken: process.env.KOBANA_TOKEN, │
   │    environment: 'sandbox'              │
   │  });                                   │
   │                                        │
   │  const pix = await Kobana.charge.pix   │
   │    .create({ amount: 1000 });          │
   └────────────────────────────────────────┘

2. Per-Client Configuration (Multi-tenant)
   ┌────────────────────────────────────────┐
   │  import { KobanaClient } from 'kobana';│
   │                                        │
   │  const client = new KobanaClient({     │
   │    apiToken: 'tenant-specific-token',  │
   │    environment: 'production'           │
   │  });                                   │
   │                                        │
   │  const pix = await client.charge.pix   │
   │    .create({ amount: 1000 });          │
   └────────────────────────────────────────┘
```

## API Response Handling

```typescript
interface ApiResponse<T> {
  data: T;
  status: number;
  headers: Record<string, string>;
}

// Success response
{
  data: { id: '123', amount: 1000, status: 'pending' },
  status: 201,
  headers: { ... }
}

// Error response (throws APIError)
{
  status: 422,
  responseBody: {
    errors: [
      { message: 'Amount must be positive', field: 'amount' }
    ]
  }
}
```

## Pagination

All list operations support pagination:

```typescript
// Request
const billets = await client.charge.bankBillet.all({
  page: 1,
  perPage: 50,
  status: 'pending'
});

// Response includes pagination metadata
// Access via response headers or wrapper
```
