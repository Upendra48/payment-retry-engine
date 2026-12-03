import type { PaymentAttempt } from "../../types/payment";

const statusStyles: Record<PaymentAttempt["status"], string> = {
  SUCCESS: "bg-emerald-400/10 text-emerald-300 border-emerald-400/25",
  FAILED: "bg-destructive/10 text-destructive border-destructive/30",
};

interface PaymentAttemptsTableProps {
  attempts: PaymentAttempt[];
  emptyMessage?: string;
}

function PaymentAttemptsTable({
  attempts,
  emptyMessage = "No gateway attempts recorded.",
}: PaymentAttemptsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-background/70 font-heading text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
          <tr>
            <th className="px-5 py-4">Attempt</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Response</th>
            <th className="px-5 py-4">Message</th>
            <th className="px-5 py-4">Duration</th>
            <th className="px-5 py-4">Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {attempts.map((attempt) => (
            <tr
              key={attempt.attempt_number}
              className="transition-colors hover:bg-accent/40"
            >
              <td className="px-5 py-4 font-heading font-semibold tabular-nums text-card-foreground">
                #{attempt.attempt_number}
              </td>
              <td className="px-5 py-4">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-1 font-heading text-xs font-semibold ${statusStyles[attempt.status]}`}
                >
                  {attempt.status}
                </span>
              </td>
              <td className="px-5 py-4 font-mono text-xs text-muted-foreground">
                {attempt.response_code}
              </td>
              <td className="px-5 py-4 text-muted-foreground">
                {attempt.response_message}
              </td>
              <td className="px-5 py-4 tabular-nums text-muted-foreground">
                {attempt.duration_ms} ms
              </td>
              <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">
                {new Date(attempt.created_at).toLocaleString()}
              </td>
            </tr>
          ))}
          {attempts.length === 0 && (
            <tr>
              <td
                colSpan={6}
                className="px-5 py-8 text-center text-muted-foreground"
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default PaymentAttemptsTable;
