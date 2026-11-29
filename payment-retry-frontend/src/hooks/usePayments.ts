
import { useQuery } from "@tanstack/react-query";
import { getPayments } from "../services/paymentService";
import type { PaymentFilters } from "../types/payment";

export const usePayments = (filters?: PaymentFilters) => {
  return useQuery({
    queryKey: ["payments", filters],
    queryFn: () => getPayments(filters),
    refetchInterval: 15_000,
  });
};
