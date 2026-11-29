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
    return <p className="text-sm text-zinc-400">Loading payments...</p>;
  }

  if (payments.isError || !payments.data) {
    return (
      <p role="alert" className="text-sm text-red-400">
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
        <h1 className="text-2xl font-bold text-white">Gateway Attempts</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Select a payment to inspect its gateway attempt history.
        </p>
      </div>

      <div className="max-w-2xl rounded-xl border border-zinc-800 bg-zinc-900 p-5">
        <p className="mb-3 text-xs text-zinc-500">
          Select from the paginated payment list.
        </p>
        <label
          htmlFor="attempt-payment"
          className="mb-2 block text-sm text-zinc-300"
        >
          Payment
        </label>
        <select
          id="attempt-payment"
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none focus:border-blue-500"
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
              className="rounded-md border border-zinc-700 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-xs text-zinc-500">Page {page}</span>
            <button
              type="button"
              disabled={!payments.data.next}
              onClick={() => {
                setSelectedId("");
                setPage((currentPage) => currentPage + 1);
              }}
              className="rounded-md border border-zinc-700 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {!selectedId ? (
        <p className="text-sm text-zinc-500">
          Choose a payment to load its attempts.
        </p>
      ) : attempts.isLoading ? (
        <p className="text-sm text-zinc-400">Loading attempts...</p>
      ) : attempts.isError ? (
        <p role="alert" className="text-sm text-red-400">
          Failed to load attempts: {attempts.error.message}
        </p>
      ) : !attempts.data ? (
        <p className="text-sm text-zinc-400">No attempt data is available.</p>
      ) : (
        <section className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 p-5">
            <div>
              <h2 className="font-semibold text-white">Attempt history</h2>
              <p className="mt-1 break-all font-mono text-xs text-zinc-500">
                {selectedId}
              </p>
            </div>
            <Link
              to={`/payments/${selectedId}`}
              className="text-sm text-blue-400 hover:text-blue-300"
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
