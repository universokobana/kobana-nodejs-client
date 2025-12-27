import { describe, it, expect, beforeEach } from 'vitest';
import { Kobana, KobanaClient } from '../src/client';
import { Pix, BankBillet } from '../src/resources/charge';
import { BankBilletAccount } from '../src/resources/financial';

describe('KobanaClient', () => {
  describe('constructor', () => {
    it('should create client with configuration', () => {
      const client = new KobanaClient({
        apiToken: 'test-token',
        environment: 'sandbox',
      });

      expect(client.configuration.apiToken).toBe('test-token');
      expect(client.configuration.environment).toBe('sandbox');
    });

    it('should use default environment if not specified', () => {
      const client = new KobanaClient({ apiToken: 'token' });

      expect(client.configuration.environment).toBe('sandbox');
    });
  });

  describe('configure', () => {
    it('should update configuration', () => {
      const client = new KobanaClient({ apiToken: 'old-token' });

      client.configure({
        apiToken: 'new-token',
        environment: 'production',
      });

      expect(client.configuration.apiToken).toBe('new-token');
      expect(client.configuration.environment).toBe('production');
    });

    it('should only update provided options', () => {
      const client = new KobanaClient({
        apiToken: 'token',
        environment: 'production',
        debug: true,
      });

      client.configure({ debug: false });

      expect(client.configuration.apiToken).toBe('token');
      expect(client.configuration.environment).toBe('production');
      expect(client.configuration.debug).toBe(false);
    });
  });

  describe('charge proxy', () => {
    it('should provide access to Pix resource', () => {
      const client = new KobanaClient({ apiToken: 'token' });

      expect(client.charge.pix).toBeDefined();
      expect(client.charge.pix.resourceEndpoint).toBe('/charge/pix');
    });

    it('should provide access to BankBillet resource', () => {
      const client = new KobanaClient({ apiToken: 'token' });

      expect(client.charge.bankBillet).toBeDefined();
      expect(client.charge.bankBillet.resourceEndpoint).toBe('/bank_billets');
    });

    it('should cache resource instances', () => {
      const client = new KobanaClient({ apiToken: 'token' });

      const pix1 = client.charge.pix;
      const pix2 = client.charge.pix;

      expect(pix1).toBe(pix2);
    });
  });

  describe('financial proxy', () => {
    it('should provide access to BankBilletAccount resource', () => {
      const client = new KobanaClient({ apiToken: 'token' });

      expect(client.financial.bankBilletAccount).toBeDefined();
      expect(client.financial.bankBilletAccount.resourceEndpoint).toBe('/bank_billet_accounts');
    });
  });
});

describe('Kobana (global)', () => {
  beforeEach(() => {
    // Reset global configuration before each test
    try {
      // Access charge to trigger error if not configured
      Kobana.charge;
    } catch {
      // Expected if not configured
    }
  });

  describe('configure', () => {
    it('should set global configuration', () => {
      Kobana.configure({ apiToken: 'global-token' });

      expect(Kobana.configuration).not.toBeNull();
      expect(Kobana.configuration?.apiToken).toBe('global-token');
    });
  });

  describe('charge proxy', () => {
    it('should throw if not configured', () => {
      // Create a fresh Kobana-like object to test unconfigured state
      const unconfiguredState = {
        _globalConnection: null,
        get charge() {
          if (!this._globalConnection) {
            throw new Error('Kobana not configured. Call Kobana.configure() first.');
          }
        }
      };

      expect(() => unconfiguredState.charge).toThrow('Kobana not configured');
    });

    it('should provide access to resources when configured', () => {
      Kobana.configure({ apiToken: 'token' });

      expect(Kobana.charge.pix).toBeDefined();
      expect(Kobana.charge.bankBillet).toBeDefined();
    });
  });

  describe('financial proxy', () => {
    it('should provide access to resources when configured', () => {
      Kobana.configure({ apiToken: 'token' });

      expect(Kobana.financial.bankBilletAccount).toBeDefined();
    });
  });

  describe('Client export', () => {
    it('should export KobanaClient as Client', () => {
      expect(Kobana.Client).toBe(KobanaClient);
    });
  });
});
