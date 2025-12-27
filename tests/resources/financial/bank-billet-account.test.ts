import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { setupPolly, filterSensitiveData, testConfig } from '../../setup';
import { KobanaClient } from '../../../src/client';
import { BankBilletAccount } from '../../../src/resources/financial';
import type { Polly } from '@pollyjs/core';

describe('BankBilletAccount Resource', () => {
  describe('unit tests', () => {
    it('should have correct resource endpoint', () => {
      expect(BankBilletAccount.resourceEndpoint).toBe('/bank_billet_accounts');
    });

    it('should create instance with attributes', () => {
      const account = new BankBilletAccount({
        id: 789,
        bankContractSlug: 'bradesco-bs-9',
        agencyNumber: '1234',
        agencyDigit: '5',
        accountNumber: '12345',
        accountDigit: '6',
        status: 'active',
        beneficiaryName: 'My Company',
        beneficiaryCnpjCpf: '12345678000199',
      });

      expect(account.id).toBe(789);
      expect(account.bankContractSlug).toBe('bradesco-bs-9');
      expect(account.agencyNumber).toBe('1234');
      expect(account.agencyDigit).toBe('5');
      expect(account.accountNumber).toBe('12345');
      expect(account.accountDigit).toBe('6');
      expect(account.status).toBe('active');
      expect(account.beneficiaryName).toBe('My Company');
      expect(account.beneficiaryCnpjCpf).toBe('12345678000199');
    });

    describe('status helpers', () => {
      it('should identify pending status', () => {
        const account = new BankBilletAccount({ status: 'pending' });
        expect(account.isPending()).toBe(true);
        expect(account.isActive()).toBe(false);
      });

      it('should identify homologating status', () => {
        const account = new BankBilletAccount({ status: 'homologating' });
        expect(account.isHomologating()).toBe(true);
        expect(account.isPending()).toBe(false);
      });

      it('should identify active status', () => {
        const account = new BankBilletAccount({ status: 'active' });
        expect(account.isActive()).toBe(true);
        expect(account.isPending()).toBe(false);
      });

      it('should identify if homologated', () => {
        const accountNotHomologated = new BankBilletAccount({ status: 'pending' });
        expect(accountNotHomologated.isHomologated()).toBe(false);

        const accountHomologated = new BankBilletAccount({
          status: 'active',
          homologatedAt: '2024-12-01T10:00:00Z',
        });
        expect(accountHomologated.isHomologated()).toBe(true);
      });
    });

    describe('getters', () => {
      it('should return all attributes via getters', () => {
        const account = new BankBilletAccount({
          id: 1,
          bankContractSlug: 'itau-bs-7',
          nextOurNumber: '000001',
          agencyNumber: '0001',
          agencyDigit: '0',
          accountNumber: '123456',
          accountDigit: '7',
          extra1: 'extra-data-1',
          extra1Digit: '1',
          extra2: 'extra-data-2',
          extra2Digit: '2',
          beneficiaryName: 'Company Name',
          beneficiaryCnpjCpf: '12345678000199',
          beneficiaryAddress: 'Av Paulista, 1000',
          name: 'Main Account',
          status: 'active',
          homologatedAt: '2024-12-01T10:00:00Z',
          nextRemittanceNumber: 100,
          configuration: { automaticShipping: true },
          createdAt: '2024-01-01',
          updatedAt: '2024-12-01',
        });

        expect(account.bankContractSlug).toBe('itau-bs-7');
        expect(account.nextOurNumber).toBe('000001');
        expect(account.agencyNumber).toBe('0001');
        expect(account.agencyDigit).toBe('0');
        expect(account.accountNumber).toBe('123456');
        expect(account.accountDigit).toBe('7');
        expect(account.extra1).toBe('extra-data-1');
        expect(account.extra1Digit).toBe('1');
        expect(account.extra2).toBe('extra-data-2');
        expect(account.extra2Digit).toBe('2');
        expect(account.beneficiaryName).toBe('Company Name');
        expect(account.beneficiaryCnpjCpf).toBe('12345678000199');
        expect(account.beneficiaryAddress).toBe('Av Paulista, 1000');
        expect(account.name).toBe('Main Account');
        expect(account.status).toBe('active');
        expect(account.homologatedAt).toBe('2024-12-01T10:00:00Z');
        expect(account.nextRemittanceNumber).toBe(100);
        expect(account.configuration).toEqual({ automaticShipping: true });
        expect(account.createdAt).toBe('2024-01-01');
        expect(account.updatedAt).toBe('2024-12-01');
      });
    });
  });

  describe('integration tests', () => {
    let polly: Polly;
    let client: KobanaClient;

    beforeAll(() => {
      polly = setupPolly('bank-billet-account-integration');
      filterSensitiveData(polly);
    });

    afterAll(async () => {
      await polly.stop();
    });

    beforeEach(() => {
      client = new KobanaClient({
        apiToken: testConfig.apiToken,
        environment: testConfig.environment,
      });
    });

    it('should have bound resource with connection', () => {
      const accountResource = client.financial.bankBilletAccount;

      expect(accountResource.resourceEndpoint).toBe('/bank_billet_accounts');
      expect(accountResource._connection).toBeDefined();
    });
  });
});
