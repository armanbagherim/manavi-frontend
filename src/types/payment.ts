export interface PaymentMethod {
  value: string;
  label: string;
  logo: string | null;
  description: string;
}

export type PaymentMethodsResponse = PaymentMethod[];

/** GET account/profile/payment-history/ */
export interface PaymentHistoryItem {
  id: number;
  amount: string | number;
  created_at: string;
  status: string;
  description: string;
  order_id?: number | null;
  donation_id?: number | null;
}

export type PaymentHistoryResponse = PaymentHistoryItem[];
