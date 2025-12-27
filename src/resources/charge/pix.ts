import { BaseResource } from '../base';
import type { PixChargeCreateParams, PixChargeListParams } from '../../types/resources';
import type { RequestOptions } from '../../types/api';

export class Pix extends BaseResource {
  static resourceEndpoint = '/charge/pix';

  get amount(): number | undefined {
    return this.get('amount') as number | undefined;
  }

  get expireAt(): string | undefined {
    return this.get('expireAt') as string | undefined;
  }

  get status(): string | undefined {
    return this.get('status') as string | undefined;
  }

  get customerPersonName(): string | undefined {
    return this.get('customerPersonName') as string | undefined;
  }

  get customerCnpjCpf(): string | undefined {
    return this.get('customerCnpjCpf') as string | undefined;
  }

  get customerEmail(): string | undefined {
    return this.get('customerEmail') as string | undefined;
  }

  get customerPhoneNumber(): string | undefined {
    return this.get('customerPhoneNumber') as string | undefined;
  }

  get description(): string | undefined {
    return this.get('description') as string | undefined;
  }

  get meta(): Record<string, unknown> | undefined {
    return this.get('meta') as Record<string, unknown> | undefined;
  }

  get qrCode(): string | undefined {
    return this.get('qrCode') as string | undefined;
  }

  get qrCodeUrl(): string | undefined {
    return this.get('qrCodeUrl') as string | undefined;
  }

  get copyPaste(): string | undefined {
    return this.get('copyPaste') as string | undefined;
  }

  get txid(): string | undefined {
    return this.get('txid') as string | undefined;
  }

  get paidAt(): string | undefined {
    return this.get('paidAt') as string | undefined;
  }

  get paidAmount(): number | undefined {
    return this.get('paidAmount') as number | undefined;
  }

  get createdAt(): string | undefined {
    return this.get('createdAt') as string | undefined;
  }

  get updatedAt(): string | undefined {
    return this.get('updatedAt') as string | undefined;
  }

  static async create(
    attributes: PixChargeCreateParams,
    options?: RequestOptions
  ): Promise<Pix> {
    return super.create(attributes as Record<string, unknown>, options) as unknown as Promise<Pix>;
  }

  static async find(id: string | number, params?: PixChargeListParams): Promise<Pix | null> {
    return super.find(id, params as Record<string, unknown>) as unknown as Promise<Pix | null>;
  }

  static async all(params?: PixChargeListParams): Promise<Pix[]> {
    return super.all(params as Record<string, unknown>) as unknown as Promise<Pix[]>;
  }

  static async findBy(params: PixChargeListParams): Promise<Pix | null> {
    return super.findBy(params as Record<string, unknown>) as unknown as Promise<Pix | null>;
  }

  isPending(): boolean {
    return this.status === 'pending';
  }

  isPaid(): boolean {
    return this.status === 'paid';
  }

  isCanceled(): boolean {
    return this.status === 'canceled';
  }

  isExpired(): boolean {
    return this.status === 'expired';
  }
}
