import { BaseResource } from '../base';
import type {
  BankBilletCreateParams,
  BankBilletListParams,
} from '../../types/resources';
import type { RequestOptions } from '../../types/api';

export class BankBillet extends BaseResource {
  static resourceEndpoint = '/bank_billets';

  get amount(): number | undefined {
    return this.get('amount') as number | undefined;
  }

  get expireAt(): string | undefined {
    return this.get('expireAt') as string | undefined;
  }

  get customerPersonName(): string | undefined {
    return this.get('customerPersonName') as string | undefined;
  }

  get customerCnpjCpf(): string | undefined {
    return this.get('customerCnpjCpf') as string | undefined;
  }

  get customerState(): string | undefined {
    return this.get('customerState') as string | undefined;
  }

  get customerCityName(): string | undefined {
    return this.get('customerCityName') as string | undefined;
  }

  get customerZipcode(): string | undefined {
    return this.get('customerZipcode') as string | undefined;
  }

  get customerAddress(): string | undefined {
    return this.get('customerAddress') as string | undefined;
  }

  get customerNeighborhood(): string | undefined {
    return this.get('customerNeighborhood') as string | undefined;
  }

  get customerAddressNumber(): string | undefined {
    return this.get('customerAddressNumber') as string | undefined;
  }

  get customerAddressComplement(): string | undefined {
    return this.get('customerAddressComplement') as string | undefined;
  }

  get customerPhoneNumber(): string | undefined {
    return this.get('customerPhoneNumber') as string | undefined;
  }

  get customerEmail(): string | undefined {
    return this.get('customerEmail') as string | undefined;
  }

  get bankBilletAccountId(): number | undefined {
    return this.get('bankBilletAccountId') as number | undefined;
  }

  get ourNumber(): string | undefined {
    return this.get('ourNumber') as string | undefined;
  }

  get status(): string | undefined {
    return this.get('status') as string | undefined;
  }

  get shippingStatus(): string | undefined {
    return this.get('shippingStatus') as string | undefined;
  }

  get meta(): Record<string, unknown> | undefined {
    return this.get('meta') as Record<string, unknown> | undefined;
  }

  get notes(): string | undefined {
    return this.get('notes') as string | undefined;
  }

  get instructions(): string | undefined {
    return this.get('instructions') as string | undefined;
  }

  get pixEnabled(): boolean | undefined {
    return this.get('pixEnabled') as boolean | undefined;
  }

  get createdAt(): string | undefined {
    return this.get('createdAt') as string | undefined;
  }

  get updatedAt(): string | undefined {
    return this.get('updatedAt') as string | undefined;
  }

  static async create(
    attributes: BankBilletCreateParams,
    options?: RequestOptions
  ): Promise<BankBillet> {
    return super.create(attributes as Record<string, unknown>, options) as unknown as Promise<BankBillet>;
  }

  static async find(
    id: string | number,
    params?: BankBilletListParams
  ): Promise<BankBillet | null> {
    return super.find(id, params as Record<string, unknown>) as unknown as Promise<BankBillet | null>;
  }

  static async all(params?: BankBilletListParams): Promise<BankBillet[]> {
    return super.all(params as Record<string, unknown>) as unknown as Promise<BankBillet[]>;
  }

  static async findBy(params: BankBilletListParams): Promise<BankBillet | null> {
    return super.findBy(params as Record<string, unknown>) as unknown as Promise<BankBillet | null>;
  }

  isPending(): boolean {
    return this.status === 'pending';
  }

  isOpened(): boolean {
    return this.status === 'opened';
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
