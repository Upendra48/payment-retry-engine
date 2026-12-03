
import { useState } from "react";
import { Plus } from "lucide-react";

import { usePayments } from "../hooks/usePayments";
import { useCreatePayment } from "../hooks/useCreatePayment";
import PaymentRequestForm from "../components/payments/PaymentRequestForm";
import RecentPayments from "../components/dashboard/RecentPayments";
import type { CreatePaymentPayload } from "../types/payment";

function Payments() {
  const { data, isLoading, isError, error } = usePayments();
  const createPayment = useCreatePayment();
  const [formVersion, setFormVersion] = useState(0);

  const handleSubmit = (payload: CreatePaymentPayload) => {
    createPayment.mutate(payload, {
      onSuccess: () => setFormVersion((version) => version + 1),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Payments</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          View, create, and monitor payment transactions.
        </p>
      </div>

      {/* Create Payment Form */}
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="mb-5 flex items-center gap-2">
          <Plus size={20} className="text-primary" />
          <h2 className="font-heading text-lg font-semibold text-card-foreground">
            Create Payment
          </h2>
        </div>

        <PaymentRequestForm
          key={formVersion}
          isSubmitting={createPayment.isPending}
          onSubmit={handleSubmit}
        />

        {createPayment.isError && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            Payment creation failed: {createPayment.error.message}
          </p>
        )}

        {createPayment.isSuccess && (
          <p className="mt-4 text-sm text-emerald-300">
            Payment created successfully. ID: {createPayment.data.id}
          </p>
        )}
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading payments...</p>
      ) : isError ? (
        <p role="alert" className="text-sm text-destructive">
          Failed to load payments: {error.message}
        </p>
      ) : !data ? (
        <p role="alert" className="text-sm text-destructive">
          Payment list is unavailable.
        </p>
      ) : (
        <RecentPayments payments={data.results} />
      )}
    </div>
  );
}

export default Payments;
