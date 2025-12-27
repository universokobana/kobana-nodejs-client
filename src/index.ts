// Main exports
export { Kobana, KobanaClient } from './client';
export { Configuration } from './configuration';

// Error exports
export {
  KobanaError,
  ConfigurationError,
  ConnectionError,
  ResourceNotFoundError,
  UnauthorizedError,
  ValidationError,
  APIError,
} from './errors';

// Resource exports
export { BaseResource } from './resources/base';
export { Connection } from './resources/connection';
export { Pix, BankBillet } from './resources/charge';
export { BankBilletAccount } from './resources/financial';

// Type exports
export type {
  Environment,
  ApiVersion,
  ConfigurationOptions,
  ConfigurationInterface,
} from './types/configuration';

export type {
  ApiResponse,
  ApiErrorResponse,
  PaginationParams,
  RequestOptions,
} from './types/api';

export type {
  ResourceAttributes,
  ResourceMeta,
  BankBilletAccountAttributes,
  BankBilletAccountCreateParams,
  BankBilletAccountListParams,
  BankBilletAttributes,
  BankBilletCreateParams,
  BankBilletListParams,
  PixChargeAttributes,
  PixChargeCreateParams,
  PixChargeListParams,
} from './types/resources';
