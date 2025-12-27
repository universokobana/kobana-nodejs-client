import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { setupPolly, filterSensitiveData, testConfig } from '../../setup';
import { KobanaClient } from '../../../src/client';
import { Pix } from '../../../src/resources/charge';
import type { Polly } from '@pollyjs/core';

describe('Pix Resource', () => {
  describe('unit tests', () => {
    it('should have correct resource endpoint', () => {
      expect(Pix.resourceEndpoint).toBe('/charge/pix');
    });

    it('should create instance with attributes', () => {
      const pix = new Pix({
        id: 123,
        amount: 1000,
        status: 'pending',
        customerPersonName: 'John Doe',
        customerCnpjCpf: '12345678901',
      });

      expect(pix.id).toBe(123);
      expect(pix.amount).toBe(1000);
      expect(pix.status).toBe('pending');
      expect(pix.customerPersonName).toBe('John Doe');
      expect(pix.customerCnpjCpf).toBe('12345678901');
    });

    describe('status helpers', () => {
      it('should identify pending status', () => {
        const pix = new Pix({ status: 'pending' });
        expect(pix.isPending()).toBe(true);
        expect(pix.isPaid()).toBe(false);
      });

      it('should identify paid status', () => {
        const pix = new Pix({ status: 'paid' });
        expect(pix.isPaid()).toBe(true);
        expect(pix.isPending()).toBe(false);
      });

      it('should identify canceled status', () => {
        const pix = new Pix({ status: 'canceled' });
        expect(pix.isCanceled()).toBe(true);
      });

      it('should identify expired status', () => {
        const pix = new Pix({ status: 'expired' });
        expect(pix.isExpired()).toBe(true);
      });
    });

    describe('getters', () => {
      it('should return all attributes via getters', () => {
        const pix = new Pix({
          id: 1,
          amount: 5000,
          expireAt: '2024-12-31',
          status: 'pending',
          customerPersonName: 'Test User',
          customerCnpjCpf: '11122233344',
          customerEmail: 'test@example.com',
          customerPhoneNumber: '11999999999',
          description: 'Test payment',
          meta: { orderId: '123' },
          qrCode: 'qr-data',
          qrCodeUrl: 'https://example.com/qr.png',
          copyPaste: 'pix-copy-paste',
          txid: 'tx123',
          paidAt: '2024-12-15',
          paidAmount: 5000,
          createdAt: '2024-12-01',
          updatedAt: '2024-12-10',
        });

        expect(pix.amount).toBe(5000);
        expect(pix.expireAt).toBe('2024-12-31');
        expect(pix.status).toBe('pending');
        expect(pix.customerPersonName).toBe('Test User');
        expect(pix.customerCnpjCpf).toBe('11122233344');
        expect(pix.customerEmail).toBe('test@example.com');
        expect(pix.customerPhoneNumber).toBe('11999999999');
        expect(pix.description).toBe('Test payment');
        expect(pix.meta).toEqual({ orderId: '123' });
        expect(pix.qrCode).toBe('qr-data');
        expect(pix.qrCodeUrl).toBe('https://example.com/qr.png');
        expect(pix.copyPaste).toBe('pix-copy-paste');
        expect(pix.txid).toBe('tx123');
        expect(pix.paidAt).toBe('2024-12-15');
        expect(pix.paidAmount).toBe(5000);
        expect(pix.createdAt).toBe('2024-12-01');
        expect(pix.updatedAt).toBe('2024-12-10');
      });
    });
  });

  describe('integration tests', () => {
    let polly: Polly;
    let client: KobanaClient;

    beforeAll(() => {
      polly = setupPolly('pix-integration');
      filterSensitiveData(polly);
    });

    afterAll(async () => {
      await polly.stop();
    });

    beforeEach(() => {
      client = new KobanaClient({
        apiToken: testConfig.apiToken,
        environment: testConfig.environment,
        apiVersion: 'v2',
      });
    });

    it('should have bound resource with connection', () => {
      const pixResource = client.charge.pix;

      expect(pixResource.resourceEndpoint).toBe('/charge/pix');
      expect(pixResource._connection).toBeDefined();
    });
  });
});
