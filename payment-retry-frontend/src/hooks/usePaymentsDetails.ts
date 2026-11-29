
import { useQuery } from "@tanstack/react-query";
import { getPayment } from "../services/paymentService";

export const usePaymentDetails = (paymentId: string) => {
  return useQuery({
    queryKey: ["payment", paymentId],
    queryFn: () => getPayment(paymentId),
    enabled: Boolean(paymentId),
    refetchInterval: 15_000,
  });
};
