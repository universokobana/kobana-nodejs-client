import type {
  Environment,
  ApiVersion,
  ConfigurationOptions,
  ConfigurationInterface,
} from './types/configuration';

const BASE_URLS: Record<ApiVersion, Record<Environment, string>> = {
  v1: {
    sandbox: 'https://api-sandbox.kobana.com.br/v1',
    production: 'https://api.kobana.com.br/v1',
  },
  v2: {
    sandbox: 'https://api-sandbox.kobana.com.br/v2',
    production: 'https://api.kobana.com.br/v2',
  },
};

export class Configuration implements ConfigurationInterface {
  public apiToken: string;
  public environment: Environment;
  public apiVersion: ApiVersion;
  public customHeaders: Record<string, string>;
  public debug: boolean;

  constructor(options: ConfigurationOptions) {
    this.apiToken = options.apiToken;
    this.environment = options.environment || 'sandbox';
    this.apiVersion = options.apiVersion || 'v1';
    this.customHeaders = options.customHeaders || {};
    this.debug = options.debug || false;
  }

  getBaseUrl(): string {
    return BASE_URLS[this.apiVersion][this.environment];
  }

  getHeaders(): Record<string, string> {
    return {
      Authorization: `Bearer ${this.apiToken}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...this.customHeaders,
    };
  }

  toString(): string {
    return `Configuration { environment: ${this.environment}, apiVersion: ${this.apiVersion}, apiToken: [REDACTED] }`;
  }

  toJSON(): Record<string, unknown> {
    return {
      environment: this.environment,
      apiVersion: this.apiVersion,
      customHeaders: this.customHeaders,
      debug: this.debug,
      apiToken: '[REDACTED]',
    };
  }
}
