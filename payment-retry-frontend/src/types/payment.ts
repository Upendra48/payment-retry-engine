
export type PaymentStatus =
  | "PENDING"
  | "PROCESSING"
  | "RETRYING"
  | "SUCCESS"
  | "FAILED";

export type PaymentAttemptStatus = "SUCCESS" | "FAILED";

export interface Payment {
  id: string;
  amount: string;
  currency: string;
  customer_email: string;
  description: string;
  status: PaymentStatus;
  retry_count: number;
  max_retries: number;
  next_retry_at: string | null;
  gateway_reference: string;
  created_at: string;
}

export interface PaymentAttempt {
  attempt_number: number;
  status: PaymentAttemptStatus;
  response_code: string;
  response_message: string;
  duration_ms: number;
  created_at: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface PaymentAnalytics {
  total_payments: number;
  successful_payments: number;
  failed_payments: number;
  retrying_payments: number;
  pending_payments: number;
  total_amount_processed: string | null;
  successful_amount: string | null;
  failed_amount: string | null;
  average_retry_count: number;
  success_rate: number;
}

export interface CreatePaymentPayload {
  amount: string;
  currency?: string;
  customer_email: string;
  description?: string;
  idempotency_key: string;
}

export interface PaymentFilters {
  created_after?: string;
  created_before?: string;
  currency?: string;
  customer_email?: string;
  max_amount?: number;
  min_amount?: number;
  ordering?: string;
  page?: number;
  search?: string;
  status?: PaymentStatus;
}
