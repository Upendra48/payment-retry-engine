
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, RefreshCw } from "lucide-react";

import PaymentAttemptsTable from "../components/payments/PaymentAttemptsTable";
import { usePaymentDetails } from "../hooks/usePaymentsDetails";
import { usePaymentAttempts } from "../hooks/usePaymentAttempts";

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
    return <p className="text-zinc-400">Loading payment details...</p>;
  }

  if (paymentIsError || !payment) {
    return (
      <p role="alert" className="text-red-400">
        Unable to load payment details
        {paymentError instanceof Error ? `: ${paymentError.message}` : "."}
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/payments"
        className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
      >
        <ArrowLeft size={16} />
        Back to Payments
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-white">
          Payment Details
        </h1>

        <p className="mt-2 break-all font-mono text-sm text-zinc-500">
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
            className="rounded-xl border border-zinc-800 bg-zinc-900 p-5"
          >
            <p className="text-sm text-zinc-400">{label}</p>
            <p className="mt-3 break-all font-medium text-white">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900">
        <div className="border-b border-zinc-800 p-5">
          <div className="flex items-center gap-2">
            <RefreshCw size={18} className="text-amber-400" />
            <h2 className="text-lg font-semibold text-white">
              Gateway Attempt History
            </h2>
          </div>

          <p className="mt-1 text-sm text-zinc-400">
            History of payment processing attempts.
          </p>
        </div>

        {attemptsLoading ? (
          <p className="p-5 text-sm text-zinc-400">
            Loading attempts...
          </p>
        ) : attemptsIsError ? (
          <p role="alert" className="p-5 text-sm text-red-400">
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
