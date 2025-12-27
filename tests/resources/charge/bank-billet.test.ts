import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { setupPolly, filterSensitiveData, testConfig } from '../../setup';
import { KobanaClient } from '../../../src/client';
import { BankBillet } from '../../../src/resources/charge';
import type { Polly } from '@pollyjs/core';

describe('BankBillet Resource', () => {
  describe('unit tests', () => {
    it('should have correct resource endpoint', () => {
      expect(BankBillet.resourceEndpoint).toBe('/bank_billets');
    });

    it('should create instance with attributes', () => {
      const billet = new BankBillet({
        id: 456,
        amount: 15000,
        expireAt: '2024-12-31',
        status: 'opened',
        customerPersonName: 'Jane Doe',
        customerCnpjCpf: '98765432100',
      });

      expect(billet.id).toBe(456);
      expect(billet.amount).toBe(15000);
      expect(billet.expireAt).toBe('2024-12-31');
      expect(billet.status).toBe('opened');
      expect(billet.customerPersonName).toBe('Jane Doe');
      expect(billet.customerCnpjCpf).toBe('98765432100');
    });

    describe('status helpers', () => {
      it('should identify pending status', () => {
        const billet = new BankBillet({ status: 'pending' });
        expect(billet.isPending()).toBe(true);
        expect(billet.isOpened()).toBe(false);
      });

      it('should identify opened status', () => {
        const billet = new BankBillet({ status: 'opened' });
        expect(billet.isOpened()).toBe(true);
        expect(billet.isPending()).toBe(false);
      });

      it('should identify paid status', () => {
        const billet = new BankBillet({ status: 'paid' });
        expect(billet.isPaid()).toBe(true);
      });

      it('should identify canceled status', () => {
        const billet = new BankBillet({ status: 'canceled' });
        expect(billet.isCanceled()).toBe(true);
      });

      it('should identify expired status', () => {
        const billet = new BankBillet({ status: 'expired' });
        expect(billet.isExpired()).toBe(true);
      });
    });

    describe('getters', () => {
      it('should return all attributes via getters', () => {
        const billet = new BankBillet({
          id: 1,
          amount: 10000,
          expireAt: '2024-12-31',
          customerPersonName: 'Test Customer',
          customerCnpjCpf: '11122233344',
          customerState: 'SP',
          customerCityName: 'Sao Paulo',
          customerZipcode: '01310100',
          customerAddress: 'Av Paulista',
          customerNeighborhood: 'Bela Vista',
          customerAddressNumber: '1000',
          customerAddressComplement: 'Sala 101',
          customerPhoneNumber: '11999999999',
          customerEmail: 'customer@example.com',
          bankBilletAccountId: 789,
          ourNumber: '000001',
          status: 'opened',
          shippingStatus: 'registered',
          meta: { invoiceId: 'INV-001' },
          notes: 'Payment notes',
          instructions: 'Do not accept after due date',
          pixEnabled: true,
          createdAt: '2024-12-01',
          updatedAt: '2024-12-10',
        });

        expect(billet.amount).toBe(10000);
        expect(billet.expireAt).toBe('2024-12-31');
        expect(billet.customerPersonName).toBe('Test Customer');
        expect(billet.customerCnpjCpf).toBe('11122233344');
        expect(billet.customerState).toBe('SP');
        expect(billet.customerCityName).toBe('Sao Paulo');
        expect(billet.customerZipcode).toBe('01310100');
        expect(billet.customerAddress).toBe('Av Paulista');
        expect(billet.customerNeighborhood).toBe('Bela Vista');
        expect(billet.customerAddressNumber).toBe('1000');
        expect(billet.customerAddressComplement).toBe('Sala 101');
        expect(billet.customerPhoneNumber).toBe('11999999999');
        expect(billet.customerEmail).toBe('customer@example.com');
        expect(billet.bankBilletAccountId).toBe(789);
        expect(billet.ourNumber).toBe('000001');
        expect(billet.status).toBe('opened');
        expect(billet.shippingStatus).toBe('registered');
        expect(billet.meta).toEqual({ invoiceId: 'INV-001' });
        expect(billet.notes).toBe('Payment notes');
        expect(billet.instructions).toBe('Do not accept after due date');
        expect(billet.pixEnabled).toBe(true);
        expect(billet.createdAt).toBe('2024-12-01');
        expect(billet.updatedAt).toBe('2024-12-10');
      });
    });
  });

  describe('integration tests', () => {
    let polly: Polly;
    let client: KobanaClient;

    beforeAll(() => {
      polly = setupPolly('bank-billet-integration');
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
      const billetResource = client.charge.bankBillet;

      expect(billetResource.resourceEndpoint).toBe('/bank_billets');
      expect(billetResource._connection).toBeDefined();
    });
  });
});
