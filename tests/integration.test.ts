import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { setupPolly, filterSensitiveData, testConfig } from './setup';
import { KobanaClient } from '../src/client';
import type { Polly } from '@pollyjs/core';

describe('Integration Tests', () => {
  let polly: Polly;
  let client: KobanaClient;

  beforeAll(() => {
    polly = setupPolly('integration-real-api');
    filterSensitiveData(polly);

    client = new KobanaClient({
      apiToken: testConfig.apiToken,
      environment: 'sandbox',
    });
  });

  afterAll(async () => {
    await polly.stop();
  });

  describe('BankBilletAccount', () => {
    it('should list bank billet accounts', async () => {
      const accounts = await client.financial.bankBilletAccount.all();

      expect(Array.isArray(accounts)).toBe(true);
      // Each account should have expected properties
      if (accounts.length > 0) {
        const account = accounts[0];
        expect(account.id).toBeDefined();
      }
    });
  });

  describe('BankBillet', () => {
    it('should list bank billets', async () => {
      const billets = await client.charge.bankBillet.all({ page: 1, perPage: 5 });

      expect(Array.isArray(billets)).toBe(true);
      if (billets.length > 0) {
        const billet = billets[0];
        expect(billet.id).toBeDefined();
        expect(billet.amount).toBeDefined();
      }
    });
  });
});
