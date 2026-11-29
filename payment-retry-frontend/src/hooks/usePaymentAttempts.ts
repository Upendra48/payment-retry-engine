import { useQuery } from "@tanstack/react-query";
import { getPaymentAttempts } from "../services/paymentService";

export const usePaymentAttempts = (paymentId: string) => {
  return useQuery({
    queryKey: ["payment-attempts", paymentId],
    queryFn: () => getPaymentAttempts(paymentId),
    enabled: Boolean(paymentId),
  });
};