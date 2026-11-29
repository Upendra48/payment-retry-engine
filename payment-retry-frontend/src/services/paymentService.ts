
import api from "./api";

import type {
  Payment,
  PaymentAttempt,
  PaginatedResponse,
  CreatePaymentPayload,
  PaymentFilters,
  PaymentAnalytics,
} from "../types/payment";

export const getPayments = async (
  filters?: PaymentFilters
): Promise<PaginatedResponse<Payment>> => {
  const response = await api.get<PaginatedResponse<Payment>>(
    "/api/payments/",
    { params: filters }
  );

  return response.data;
};

export const getPaymentAnalytics = async (): Promise<PaymentAnalytics> => {
  const response = await api.get<PaymentAnalytics>(
    "/api/payments/analytics/"
  );

  return response.data;
};

export const getPayment = async (
  paymentId: string
): Promise<Payment> => {
  const response = await api.get<Payment>(
    `/api/payments/${paymentId}/`
  );

  return response.data;
};

export const getPaymentAttempts = async (
  paymentId: string,
  page: number = 1
): Promise<PaginatedResponse<PaymentAttempt>> => {
  const response = await api.get<PaginatedResponse<PaymentAttempt>>(
    `/api/payments/${paymentId}/attempts/`,
    { params: { page } }
  );


  return response.data;
};

export const createPayment = async (
  payload: CreatePaymentPayload
): Promise<Payment> => {
  const response = await api.post<Payment>(
    "/api/payments/",
    payload
  );

  return response.data;
};
