export type Environment = 'sandbox' | 'production';
export type ApiVersion = 'v1' | 'v2';

export interface ConfigurationOptions {
  apiToken: string;
  environment?: Environment;
  apiVersion?: ApiVersion;
  customHeaders?: Record<string, string>;
  debug?: boolean;
}

export interface ConfigurationInterface {
  apiToken: string;
  environment: Environment;
  apiVersion: ApiVersion;
  customHeaders: Record<string, string>;
  debug: boolean;
  getBaseUrl(): string;
  getHeaders(): Record<string, string>;
}
