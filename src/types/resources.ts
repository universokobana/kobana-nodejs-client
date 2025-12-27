export type ResourceAttributes = Record<string, unknown>;

export interface ResourceMeta {
  id?: string | number;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

// Bank Billet Account types
export interface BankBilletAccountAttributes extends ResourceMeta {
  bankContractSlug?: string;
  nextOurNumber?: string;
  agencyNumber?: string;
  agencyDigit?: string;
  accountNumber?: string;
  accountDigit?: string;
  extra1?: string;
  extra1Digit?: string;
  extra2?: string;
  extra2Digit?: string;
  beneficiaryName?: string;
  beneficiaryCnpjCpf?: string;
  beneficiaryAddress?: string;
  name?: string;
  status?: string;
  homologatedAt?: string;
  nextRemittanceNumber?: number;
  configuration?: Record<string, unknown>;
}

export interface BankBilletAccountCreateParams {
  bankContractSlug: string;
  nextOurNumber?: string;
  agencyNumber: string;
  agencyDigit?: string;
  accountNumber: string;
  accountDigit?: string;
  extra1?: string;
  extra1Digit?: string;
  extra2?: string;
  extra2Digit?: string;
  beneficiaryName?: string;
  beneficiaryCnpjCpf?: string;
  beneficiaryAddress?: string;
  name?: string;
  configuration?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface BankBilletAccountListParams {
  page?: number;
  perPage?: number;
  [key: string]: unknown;
}

// Bank Billet types
export interface BankBilletAttributes extends ResourceMeta {
  amount?: number;
  expireAt?: string;
  customerPersonName?: string;
  customerCnpjCpf?: string;
  customerState?: string;
  customerCityName?: string;
  customerZipcode?: string;
  customerAddress?: string;
  customerNeighborhood?: string;
  customerAddressNumber?: string;
  customerAddressComplement?: string;
  customerPhoneNumber?: string;
  customerEmail?: string;
  bankBilletAccountId?: number;
  ourNumber?: string;
  status?: string;
  shippingStatus?: string;
  meta?: Record<string, unknown>;
  notes?: string;
  instructions?: string;
  demonstrative?: string;
  acceptAfterDueDateDays?: number;
  fineType?: number;
  finePercentage?: number;
  fineValue?: number;
  interestType?: number;
  interestDailyPercentage?: number;
  interestDailyValue?: number;
  interestMonthlyPercentage?: number;
  discountType?: number;
  discountLimitDate?: string;
  discountValue?: number;
  discountPercentage?: number;
  discount2Type?: number;
  discount2LimitDate?: string;
  discount2Value?: number;
  discount2Percentage?: number;
  discount3Type?: number;
  discount3LimitDate?: string;
  discount3Value?: number;
  discount3Percentage?: number;
  guarantor?: Record<string, unknown>;
  splitRules?: Array<Record<string, unknown>>;
  pixEnabled?: boolean;
}

export interface BankBilletCreateParams {
  amount: number;
  expireAt: string;
  customerPersonName: string;
  customerCnpjCpf: string;
  customerState?: string;
  customerCityName?: string;
  customerZipcode?: string;
  customerAddress?: string;
  customerNeighborhood?: string;
  customerAddressNumber?: string;
  customerAddressComplement?: string;
  customerPhoneNumber?: string;
  customerEmail?: string;
  bankBilletAccountId?: number;
  meta?: Record<string, unknown>;
  notes?: string;
  instructions?: string;
  demonstrative?: string;
  acceptAfterDueDateDays?: number;
  fineType?: number;
  finePercentage?: number;
  fineValue?: number;
  interestType?: number;
  interestDailyPercentage?: number;
  interestDailyValue?: number;
  interestMonthlyPercentage?: number;
  discountType?: number;
  discountLimitDate?: string;
  discountValue?: number;
  discountPercentage?: number;
  pixEnabled?: boolean;
  [key: string]: unknown;
}

export interface BankBilletListParams {
  page?: number;
  perPage?: number;
  status?: string;
  customerCnpjCpf?: string;
  ourNumber?: string;
  createdFrom?: string;
  createdTo?: string;
  expireFrom?: string;
  expireTo?: string;
  paidFrom?: string;
  paidTo?: string;
  [key: string]: unknown;
}

// PIX types
export interface PixChargeAttributes extends ResourceMeta {
  amount?: number;
  expireAt?: string;
  status?: string;
  customerPersonName?: string;
  customerCnpjCpf?: string;
  customerEmail?: string;
  customerPhoneNumber?: string;
  description?: string;
  meta?: Record<string, unknown>;
  qrCode?: string;
  qrCodeUrl?: string;
  copyPaste?: string;
  txid?: string;
  paidAt?: string;
  paidAmount?: number;
}

export interface PixChargeCreateParams {
  amount: number;
  expireAt?: string;
  customerPersonName?: string;
  customerCnpjCpf?: string;
  customerEmail?: string;
  customerPhoneNumber?: string;
  description?: string;
  meta?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface PixChargeListParams {
  page?: number;
  perPage?: number;
  status?: string;
  createdFrom?: string;
  createdTo?: string;
  [key: string]: unknown;
}
