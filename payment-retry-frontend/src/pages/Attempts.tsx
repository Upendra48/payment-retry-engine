import { useState } from "react";
import { Link } from "react-router-dom";

import PaymentAttemptsTable from "../components/payments/PaymentAttemptsTable";
import { usePaymentAttempts } from "../hooks/usePaymentAttempts";
import { usePayments } from "../hooks/usePayments";

function Attempts() {
  const [page, setPage] = useState(1);
  const payments = usePayments({ page });
  const [selectedId, setSelectedId] = useState("");
  const attempts = usePaymentAttempts(selectedId);

  if (payments.isLoading) {
    return <p className="text-sm text-muted-foreground">Loading payments...</p>;
  }

  if (payments.isError || !payments.data) {
    return (
      <p role="alert" className="text-sm text-destructive">
        Failed to load payments
        {payments.error instanceof Error
          ? `: ${payments.error.message}`
          : "."}
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Gateway Attempts</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Select a payment to inspect its gateway attempt history.
        </p>
      </div>

      <div className="max-w-2xl rounded-xl border border-border bg-card p-5">
        <p className="mb-3 text-xs text-muted-foreground">
          Select from the paginated payment list.
        </p>
        <label
          htmlFor="attempt-payment"
          className="mb-2 block font-heading text-sm font-medium text-card-foreground"
        >
          Payment
        </label>
        <select
          id="attempt-payment"
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
          className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
        >
          <option value="">Choose a payment...</option>
          {payments.data.results.map((payment) => (
            <option key={payment.id} value={payment.id}>
              {payment.customer_email} · {payment.currency} {payment.amount} ·{" "}
              {payment.id.slice(0, 8)}
            </option>
          ))}
        </select>
        {(payments.data.next || payments.data.previous) && (
          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              disabled={!payments.data.previous}
              onClick={() => {
                setSelectedId("");
                setPage((currentPage) => currentPage - 1);
              }}
              className="rounded-lg border border-border px-3 py-2 font-heading text-sm text-secondary-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-xs text-muted-foreground">Page {page}</span>
            <button
              type="button"
              disabled={!payments.data.next}
              onClick={() => {
                setSelectedId("");
                setPage((currentPage) => currentPage + 1);
              }}
              className="rounded-lg border border-border px-3 py-2 font-heading text-sm text-secondary-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {!selectedId ? (
        <p className="text-sm text-muted-foreground">
          Choose a payment to load its attempts.
        </p>
      ) : attempts.isLoading ? (
        <p className="text-sm text-muted-foreground">Loading attempts...</p>
      ) : attempts.isError ? (
        <p role="alert" className="text-sm text-destructive">
          Failed to load attempts: {attempts.error.message}
        </p>
      ) : !attempts.data ? (
        <p className="text-sm text-muted-foreground">No attempt data is available.</p>
      ) : (
        <section className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5">
            <div>
              <h2 className="font-heading font-semibold text-card-foreground">Attempt history</h2>
              <p className="mt-1 break-all font-mono text-xs text-muted-foreground">
                {selectedId}
              </p>
            </div>
            <Link
              to={`/payments/${selectedId}`}
              className="font-heading text-sm text-primary hover:text-primary/80"
            >
              View payment
            </Link>
          </div>

          <PaymentAttemptsTable
            attempts={attempts.data.results}
            emptyMessage="No gateway attempts recorded for this payment."
          />
        </section>
      )}
    </div>
  );
}

export default Attempts;
