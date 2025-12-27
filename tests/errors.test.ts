import { describe, it, expect } from 'vitest';
import {
  KobanaError,
  ConfigurationError,
  ConnectionError,
  ResourceNotFoundError,
  UnauthorizedError,
  ValidationError,
  APIError,
} from '../src/errors';

describe('Errors', () => {
  describe('KobanaError', () => {
    it('should be an instance of Error', () => {
      const error = new KobanaError('Test error');

      expect(error).toBeInstanceOf(Error);
      expect(error).toBeInstanceOf(KobanaError);
      expect(error.message).toBe('Test error');
      expect(error.name).toBe('KobanaError');
    });
  });

  describe('ConfigurationError', () => {
    it('should extend KobanaError', () => {
      const error = new ConfigurationError('Invalid configuration');

      expect(error).toBeInstanceOf(KobanaError);
      expect(error).toBeInstanceOf(ConfigurationError);
      expect(error.name).toBe('ConfigurationError');
    });
  });

  describe('ConnectionError', () => {
    it('should extend KobanaError', () => {
      const error = new ConnectionError('Network error');

      expect(error).toBeInstanceOf(KobanaError);
      expect(error).toBeInstanceOf(ConnectionError);
      expect(error.name).toBe('ConnectionError');
    });
  });

  describe('ResourceNotFoundError', () => {
    it('should have default message', () => {
      const error = new ResourceNotFoundError();

      expect(error.message).toBe('Resource not found');
      expect(error.name).toBe('ResourceNotFoundError');
    });

    it('should accept custom message', () => {
      const error = new ResourceNotFoundError('User not found');

      expect(error.message).toBe('User not found');
    });
  });

  describe('UnauthorizedError', () => {
    it('should have default message', () => {
      const error = new UnauthorizedError();

      expect(error.message).toBe('Unauthorized: Invalid or missing API token');
      expect(error.name).toBe('UnauthorizedError');
    });
  });

  describe('ValidationError', () => {
    it('should store validation errors', () => {
      const error = new ValidationError('Validation failed', [
        'Name is required',
        'Email is invalid',
      ]);

      expect(error.message).toBe('Validation failed');
      expect(error.errors).toEqual(['Name is required', 'Email is invalid']);
      expect(error.name).toBe('ValidationError');
    });

    it('should default to empty errors array', () => {
      const error = new ValidationError('Validation failed');

      expect(error.errors).toEqual([]);
    });
  });

  describe('APIError', () => {
    it('should store status and response body', () => {
      const error = new APIError({
        status: 422,
        responseBody: { errors: ['Invalid amount'] },
        errors: ['Invalid amount'],
      });

      expect(error.status).toBe(422);
      expect(error.responseBody).toEqual({ errors: ['Invalid amount'] });
      expect(error.errors).toEqual(['Invalid amount']);
      expect(error.name).toBe('APIError');
    });

    it('should generate default message from status', () => {
      const error = new APIError({ status: 500 });

      expect(error.message).toBe('API request failed with status 500');
    });

    it('should use provided message', () => {
      const error = new APIError({
        status: 400,
        message: 'Bad request: missing required field',
      });

      expect(error.message).toBe('Bad request: missing required field');
    });

    it('should default errors to empty array', () => {
      const error = new APIError({ status: 500 });

      expect(error.errors).toEqual([]);
    });
  });
});
