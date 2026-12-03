
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import type { Payment } from "../../types/payment";

interface RecentPaymentsProps {
  payments: Payment[];
}

const statusStyles: Record<string, string> = {
  SUCCESS: "bg-emerald-400/10 text-emerald-300 border-emerald-400/25",
  FAILED: "bg-destructive/10 text-destructive border-destructive/30",
  RETRYING: "bg-orange-400/10 text-orange-300 border-orange-400/25",
  PENDING: "bg-primary/10 text-primary border-primary/25",
  PROCESSING: "bg-sky-300/10 text-sky-200 border-sky-300/25",
};

function RecentPayments({ payments }: RecentPaymentsProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border p-5">
        <div>
          <h2 className="font-heading text-lg font-semibold text-card-foreground">
            Recent Payments
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Latest payment transactions
          </p>
        </div>

        <Link
          to="/payments"
          className="flex items-center gap-2 font-heading text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          View all
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-background/70 font-heading text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Payment ID</th>
              <th className="px-5 py-4">Customer</th>
              <th className="px-5 py-4">Amount</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Retries</th>
              <th className="px-5 py-4">Created At</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {payments.map((payment) => (
              <tr
                key={payment.id}
                className="transition-colors hover:bg-accent/40"
              >
                <td className="px-5 py-4 font-mono text-xs">
                  <Link
                    to={`/payments/${payment.id}`}
                    className="text-sky-300 hover:text-sky-200"
                    title="View payment details"
                  >
                    {payment.id.slice(0, 8)}...
                  </Link>
                </td>

                <td className="px-5 py-4 text-foreground">
                  {payment.customer_email}
                </td>

                <td className="px-5 py-4 font-heading font-semibold tabular-nums text-card-foreground">
                  {payment.currency} {payment.amount}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-1 font-heading text-xs font-semibold ${
                      statusStyles[payment.status] ??
                      "border-border text-muted-foreground"
                    }`}
                  >
                    {payment.status}
                  </span>
                </td>

                <td className="px-5 py-4 tabular-nums text-muted-foreground">
                  {payment.retry_count}/{payment.max_retries}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">
                  {new Date(payment.created_at).toLocaleString()}
                </td>
              </tr>
            ))}

            {payments.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-10 text-center text-muted-foreground"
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
