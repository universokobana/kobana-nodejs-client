import { describe, it, expect } from 'vitest';
import { Configuration } from '../src/configuration';

describe('Configuration', () => {
  describe('constructor', () => {
    it('should create configuration with required apiToken', () => {
      const config = new Configuration({ apiToken: 'test-token' });

      expect(config.apiToken).toBe('test-token');
      expect(config.environment).toBe('sandbox');
      expect(config.apiVersion).toBe('v1');
      expect(config.debug).toBe(false);
      expect(config.customHeaders).toEqual({});
    });

    it('should accept all configuration options', () => {
      const config = new Configuration({
        apiToken: 'my-token',
        environment: 'production',
        apiVersion: 'v2',
        debug: true,
        customHeaders: { 'X-Custom': 'value' },
      });

      expect(config.apiToken).toBe('my-token');
      expect(config.environment).toBe('production');
      expect(config.apiVersion).toBe('v2');
      expect(config.debug).toBe(true);
      expect(config.customHeaders).toEqual({ 'X-Custom': 'value' });
    });
  });

  describe('getBaseUrl', () => {
    it('should return sandbox v1 URL by default', () => {
      const config = new Configuration({ apiToken: 'token' });

      expect(config.getBaseUrl()).toBe('https://api-sandbox.kobana.com.br/v1');
    });

    it('should return production v1 URL', () => {
      const config = new Configuration({
        apiToken: 'token',
        environment: 'production',
      });

      expect(config.getBaseUrl()).toBe('https://api.kobana.com.br/v1');
    });

    it('should return sandbox v2 URL', () => {
      const config = new Configuration({
        apiToken: 'token',
        apiVersion: 'v2',
      });

      expect(config.getBaseUrl()).toBe('https://api-sandbox.kobana.com.br/v2');
    });

    it('should return production v2 URL', () => {
      const config = new Configuration({
        apiToken: 'token',
        environment: 'production',
        apiVersion: 'v2',
      });

      expect(config.getBaseUrl()).toBe('https://api.kobana.com.br/v2');
    });
  });

  describe('getHeaders', () => {
    it('should return default headers with authorization', () => {
      const config = new Configuration({ apiToken: 'my-secret-token' });
      const headers = config.getHeaders();

      expect(headers).toEqual({
        Authorization: 'Bearer my-secret-token',
        'Content-Type': 'application/json',
        Accept: 'application/json',
      });
    });

    it('should include custom headers', () => {
      const config = new Configuration({
        apiToken: 'token',
        customHeaders: {
          'X-Request-Id': '123',
          'X-Custom-Header': 'value',
        },
      });
      const headers = config.getHeaders();

      expect(headers['X-Request-Id']).toBe('123');
      expect(headers['X-Custom-Header']).toBe('value');
      expect(headers.Authorization).toBe('Bearer token');
    });
  });

  describe('toString', () => {
    it('should redact api token in string representation', () => {
      const config = new Configuration({ apiToken: 'super-secret-token' });
      const str = config.toString();

      expect(str).not.toContain('super-secret-token');
      expect(str).toContain('[REDACTED]');
      expect(str).toContain('sandbox');
    });
  });

  describe('toJSON', () => {
    it('should redact api token in JSON representation', () => {
      const config = new Configuration({
        apiToken: 'secret',
        environment: 'production',
      });
      const json = config.toJSON();

      expect(json.apiToken).toBe('[REDACTED]');
      expect(json.environment).toBe('production');
    });
  });
});
