import { useQuery } from "@tanstack/react-query";

import { getPaymentAnalytics } from "../services/paymentService";

export const usePaymentAnalytics = () =>
  useQuery({
    queryKey: ["payment-analytics"],
    queryFn: getPaymentAnalytics,
    refetchInterval: 30_000,
  });
