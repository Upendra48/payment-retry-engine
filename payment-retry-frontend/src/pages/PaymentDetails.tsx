
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, RefreshCw } from "lucide-react";

import PaymentAttemptsTable from "../components/payments/PaymentAttemptsTable";
import { usePaymentDetails } from "../hooks/usePaymentsDetails";
import { usePaymentAttempts } from "../hooks/usePaymentAttempts";

const statusStyles: Record<string, string> = {
  SUCCESS: "bg-emerald-400/10 text-emerald-300 border-emerald-400/25",
  FAILED: "bg-destructive/10 text-destructive border-destructive/30",
  RETRYING: "bg-orange-400/10 text-orange-300 border-orange-400/25",
  PENDING: "bg-primary/10 text-primary border-primary/25",
  PROCESSING: "bg-sky-300/10 text-sky-200 border-sky-300/25",
};

function PaymentDetails() {
  const { id } = useParams<{ id: string }>();

  const {
    data: payment,
    isLoading: paymentLoading,
    isError: paymentIsError,
    error: paymentError,
  } = usePaymentDetails(id ?? "");

  const {
    data: attempts,
    isLoading: attemptsLoading,
    isError: attemptsIsError,
    error: attemptsError,
  } = usePaymentAttempts(id ?? "");

  if (paymentLoading) {
    return <p className="text-muted-foreground">Loading payment details...</p>;
  }

  if (paymentIsError || !payment) {
    return (
      <p role="alert" className="text-destructive">
        Unable to load payment details
        {paymentError instanceof Error ? `: ${paymentError.message}` : "."}
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/payments"
        className="inline-flex items-center gap-2 font-heading text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft size={16} />
        Back to Payments
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-foreground">
          Payment Details
        </h1>

        <p className="mt-2 break-all font-mono text-sm text-muted-foreground">
          {payment.id}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[
          ["Amount", `${payment.currency} ${payment.amount}`],
          ["Customer", payment.customer_email],
          ["Status", payment.status],
          ["Retry Count", `${payment.retry_count}/${payment.max_retries}`],
          ["Gateway Reference", payment.gateway_reference || "Not available"],
          ["Created At", new Date(payment.created_at).toLocaleString()],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-border bg-card p-5"
          >
            <p className="font-heading text-sm font-medium text-muted-foreground">
              {label}
            </p>
            <p className="mt-3 break-all font-medium text-card-foreground">
              {label === "Status" ? (
                <span
                  className={`inline-flex rounded-full border px-2.5 py-1 font-heading text-xs font-semibold ${
                    statusStyles[value] ?? "border-border text-muted-foreground"
                  }`}
                >
                  {value}
                </span>
              ) : (
                value
              )}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border p-5">
          <div className="flex items-center gap-2">
            <RefreshCw size={18} className="text-primary" />
            <h2 className="font-heading text-lg font-semibold text-card-foreground">
              Gateway Attempt History
            </h2>
          </div>

          <p className="mt-1 text-sm text-muted-foreground">
            History of payment processing attempts.
          </p>
        </div>

        {attemptsLoading ? (
          <p className="p-5 text-sm text-muted-foreground">
            Loading attempts...
          </p>
        ) : attemptsIsError ? (
          <p role="alert" className="p-5 text-sm text-destructive">
            Failed to load attempts
            {attemptsError instanceof Error ? `: ${attemptsError.message}` : "."}
          </p>
        ) : (
          <PaymentAttemptsTable
            attempts={attempts?.results ?? []}
            emptyMessage="No gateway attempts recorded yet."
          />
        )}
      </div>
    </div>
  );
}

export default PaymentDetails;
