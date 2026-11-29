
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createPayment } from "../services/paymentService";
import type { CreatePaymentPayload } from "../types/payment";

export const useCreatePayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreatePaymentPayload) =>
      createPayment(payload),

    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["payments"] }),
        queryClient.invalidateQueries({ queryKey: ["payment-analytics"] }),
      ]),
  });
};
