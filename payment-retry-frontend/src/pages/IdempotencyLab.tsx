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
        <h1 className="text-2xl font-bold text-foreground">Idempotency Lab</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Test how the API handles repeated payment requests with the same
          idempotency key.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-5 font-heading text-lg font-semibold text-card-foreground">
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
        <div className="rounded-xl border border-border bg-background p-4">
          {responseStatus !== null && (
            <p className="mb-2 font-heading text-sm font-semibold text-foreground">
              HTTP Status: {responseStatus}
            </p>
          )}

          {requestError && (
            <p role="alert" className="mb-2 text-sm text-destructive">
              {requestError}
            </p>
          )}

          {responseBody !== null && (
            <pre className="overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs text-muted-foreground">
              {JSON.stringify(responseBody, null, 2)}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

export default IdempotencyLab;