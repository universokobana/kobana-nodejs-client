import { BaseResource } from '../base';
import type {
  BankBilletAccountAttributes,
  BankBilletAccountCreateParams,
  BankBilletAccountListParams,
} from '../../types/resources';
import type { RequestOptions } from '../../types/api';

export class BankBilletAccount extends BaseResource {
  static resourceEndpoint = '/bank_billet_accounts';

  get bankContractSlug(): string | undefined {
    return this.get('bankContractSlug') as string | undefined;
  }

  get nextOurNumber(): string | undefined {
    return this.get('nextOurNumber') as string | undefined;
  }

  get agencyNumber(): string | undefined {
    return this.get('agencyNumber') as string | undefined;
  }

  get agencyDigit(): string | undefined {
    return this.get('agencyDigit') as string | undefined;
  }

  get accountNumber(): string | undefined {
    return this.get('accountNumber') as string | undefined;
  }

  get accountDigit(): string | undefined {
    return this.get('accountDigit') as string | undefined;
  }

  get extra1(): string | undefined {
    return this.get('extra1') as string | undefined;
  }

  get extra1Digit(): string | undefined {
    return this.get('extra1Digit') as string | undefined;
  }

  get extra2(): string | undefined {
    return this.get('extra2') as string | undefined;
  }

  get extra2Digit(): string | undefined {
    return this.get('extra2Digit') as string | undefined;
  }

  get beneficiaryName(): string | undefined {
    return this.get('beneficiaryName') as string | undefined;
  }

  get beneficiaryCnpjCpf(): string | undefined {
    return this.get('beneficiaryCnpjCpf') as string | undefined;
  }

  get beneficiaryAddress(): string | undefined {
    return this.get('beneficiaryAddress') as string | undefined;
  }

  get name(): string | undefined {
    return this.get('name') as string | undefined;
  }

  get status(): string | undefined {
    return this.get('status') as string | undefined;
  }

  get homologatedAt(): string | undefined {
    return this.get('homologatedAt') as string | undefined;
  }

  get nextRemittanceNumber(): number | undefined {
    return this.get('nextRemittanceNumber') as number | undefined;
  }

  get configuration(): Record<string, unknown> | undefined {
    return this.get('configuration') as Record<string, unknown> | undefined;
  }

  get createdAt(): string | undefined {
    return this.get('createdAt') as string | undefined;
  }

  get updatedAt(): string | undefined {
    return this.get('updatedAt') as string | undefined;
  }

  static async create(
    attributes: BankBilletAccountCreateParams,
    options?: RequestOptions
  ): Promise<BankBilletAccount> {
    return super.create(attributes as Record<string, unknown>, options) as unknown as Promise<BankBilletAccount>;
  }

  static async find(
    id: string | number,
    params?: BankBilletAccountListParams
  ): Promise<BankBilletAccount | null> {
    return super.find(id, params as Record<string, unknown>) as unknown as Promise<BankBilletAccount | null>;
  }

  static async all(params?: BankBilletAccountListParams): Promise<BankBilletAccount[]> {
    return super.all(params as Record<string, unknown>) as unknown as Promise<BankBilletAccount[]>;
  }

  static async findBy(params: BankBilletAccountListParams): Promise<BankBilletAccount | null> {
    return super.findBy(params as Record<string, unknown>) as unknown as Promise<BankBilletAccount | null>;
  }

  async askHomologation(): Promise<this> {
    const connection = this.getConnection();
    const response = await connection.get<BankBilletAccountAttributes>(
      `${this.getUri()}/ask`
    );
    this._attributes = response.data;
    return this;
  }

  async validate(): Promise<this> {
    const connection = this.getConnection();
    const response = await connection.put<BankBilletAccountAttributes>(
      `${this.getUri()}/validate`,
      {}
    );
    this._attributes = response.data;
    return this;
  }

  async setDefault(): Promise<this> {
    const connection = this.getConnection();
    const response = await connection.put<BankBilletAccountAttributes>(
      `${this.getUri()}/set_default`,
      {}
    );
    this._attributes = response.data;
    return this;
  }

  isPending(): boolean {
    return this.status === 'pending';
  }

  isHomologating(): boolean {
    return this.status === 'homologating';
  }

  isActive(): boolean {
    return this.status === 'active';
  }

  isHomologated(): boolean {
    return this.homologatedAt !== undefined;
  }
}
