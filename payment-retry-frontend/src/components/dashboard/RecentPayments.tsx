
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import type { Payment } from "../../types/payment";

interface RecentPaymentsProps {
  payments: Payment[];
}

const statusStyles: Record<string, string> = {
  SUCCESS: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  FAILED: "bg-red-500/10 text-red-400 border-red-500/20",
  RETRYING: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  PENDING: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  PROCESSING: "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

function RecentPayments({ payments }: RecentPaymentsProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-800 p-5">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Recent Payments
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Latest payment transactions
          </p>
        </div>

        <Link
          to="/payments"
          className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
        >
          View all
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-950/50 text-xs uppercase text-zinc-500">
            <tr>
              <th className="px-5 py-4">Payment ID</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Amount</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Retries</th>
              <th className="px-5 py-4">Created At</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-zinc-800">
            {payments.map((payment) => (
              <tr
                key={payment.id}
                className="transition-colors hover:bg-zinc-800/40"
              >
                <td className="px-5 py-4 font-mono text-xs">
                  <Link
                    to={`/payments/${payment.id}`}
                    className="text-blue-400 hover:text-blue-300"
                    title="View payment details"
                  >
                    {payment.id.slice(0, 8)}...
                  </Link>
                </td>

                <td className="px-5 py-4 text-zinc-300">
                  {payment.customer_email}
                </td>

                <td className="px-5 py-4 font-medium text-white">
                  {payment.currency} {payment.amount}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                      statusStyles[payment.status] ??
                      "border-zinc-700 text-zinc-400"
                    }`}
                  >
                    {payment.status}
                  </span>
                </td>

                <td className="px-5 py-4 text-zinc-400">
                  {payment.retry_count}/{payment.max_retries}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-zinc-400">
                  {new Date(payment.created_at).toLocaleString()}
                </td>
              </tr>
            ))}

            {payments.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-10 text-center text-zinc-500"
                >
                  No payments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default RecentPayments;
