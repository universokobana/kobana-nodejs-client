export class KobanaError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'KobanaError';
    Object.setPrototypeOf(this, KobanaError.prototype);
  }
}

export class ConfigurationError extends KobanaError {
  constructor(message: string) {
    super(message);
    this.name = 'ConfigurationError';
    Object.setPrototypeOf(this, ConfigurationError.prototype);
  }
}

export class ConnectionError extends KobanaError {
  constructor(message: string) {
    super(message);
    this.name = 'ConnectionError';
    Object.setPrototypeOf(this, ConnectionError.prototype);
  }
}

export class ResourceNotFoundError extends KobanaError {
  constructor(message = 'Resource not found') {
    super(message);
    this.name = 'ResourceNotFoundError';
    Object.setPrototypeOf(this, ResourceNotFoundError.prototype);
  }
}

export class UnauthorizedError extends KobanaError {
  constructor(message = 'Unauthorized: Invalid or missing API token') {
    super(message);
    this.name = 'UnauthorizedError';
    Object.setPrototypeOf(this, UnauthorizedError.prototype);
  }
}

export class ValidationError extends KobanaError {
  public readonly errors: string[];

  constructor(message: string, errors: string[] = []) {
    super(message);
    this.name = 'ValidationError';
    this.errors = errors;
    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}

export class APIError extends KobanaError {
  public readonly status: number;
  public readonly responseBody: unknown;
  public readonly errors: string[];

  constructor(options: {
    message?: string;
    status: number;
    responseBody?: unknown;
    errors?: string[];
  }) {
    const message = options.message || `API request failed with status ${options.status}`;
    super(message);
    this.name = 'APIError';
    this.status = options.status;
    this.responseBody = options.responseBody;
    this.errors = options.errors || [];
    Object.setPrototypeOf(this, APIError.prototype);
  }
}
