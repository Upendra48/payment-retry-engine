import { useState } from "react";
import { isAxiosError } from "axios";

import { useQueryClient } from "@tanstack/react-query";
import PaymentRequestForm from "../components/payments/PaymentRequestForm";
import { createPayment } from "../services/paymentService";
import type { CreatePaymentPayload } from "../types/payment";

function IdempotencyLab() {
  const queryClient = useQueryClient();
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [responseBody, setResponseBody] = useState<unknown>(null);
  const [requestError, setRequestError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (payload: CreatePaymentPayload) => {
    setResponseStatus(null);
    setResponseBody(null);
    setRequestError("");
    setIsSubmitting(true);

    try {
      const payment = await createPayment(payload);
      setResponseStatus(201);
      setResponseBody(payment);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["payments"] }),
        queryClient.invalidateQueries({ queryKey: ["payment-analytics"] }),
      ]);
    } catch (error: unknown) {
      if (isAxiosError(error)) {
        setResponseStatus(error.response?.status ?? null);
        setResponseBody(error.response?.data ?? null);

        if (!error.response) {
          setRequestError(error.message || "The request could not reach the API.");
        }
      } else {
        setRequestError("An unexpected error occurred.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Idempotency Lab</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Test how the API handles repeated payment requests with the same
          idempotency key.
        </p>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
        <h2 className="mb-5 text-lg font-semibold text-white">
          Payment Request
        </h2>
        <PaymentRequestForm
          initialValues={{
            amount: "2500.00",
            customer_email: "test@example.com",
            description: "Idempotency Lab test",
          }}
          isSubmitting={isSubmitting}
          submitLabel="Submit Request"
          submittingLabel="Submitting..."
          onSubmit={handleSubmit}
        />
      </div>

      {(responseStatus !== null || requestError) && (
        <div className="rounded-md border border-zinc-700 bg-zinc-950 p-4">
          {responseStatus !== null && (
            <p className="mb-2 text-sm font-semibold text-white">
              HTTP Status: {responseStatus}
            </p>
          )}

          {requestError && (
            <p role="alert" className="mb-2 text-sm text-red-400">
              {requestError}
            </p>
          )}

          {responseBody !== null && (
            <pre className="overflow-x-auto whitespace-pre-wrap break-words text-xs text-zinc-300">
              {JSON.stringify(responseBody, null, 2)}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

export default IdempotencyLab;