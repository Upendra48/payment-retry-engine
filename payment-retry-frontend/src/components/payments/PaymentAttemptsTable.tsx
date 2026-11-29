import type { PaymentAttempt } from "../../types/payment";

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
        <thead className="bg-zinc-950/50 text-xs uppercase text-zinc-500">
          <tr>
            <th className="px-5 py-4">Attempt</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Response</th>
            <th className="px-5 py-4">Message</th>
            <th className="px-5 py-4">Duration</th>
            <th className="px-5 py-4">Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800">
          {attempts.map((attempt) => (
            <tr key={attempt.attempt_number}>
              <td className="px-5 py-4 text-white">
                #{attempt.attempt_number}
              </td>
              <td className="px-5 py-4 text-white">{attempt.status}</td>
              <td className="px-5 py-4 text-zinc-400">
                {attempt.response_code}
              </td>
              <td className="px-5 py-4 text-zinc-400">
                {attempt.response_message}
              </td>
              <td className="px-5 py-4 text-zinc-400">
                {attempt.duration_ms} ms
              </td>
              <td className="whitespace-nowrap px-5 py-4 text-zinc-400">
                {new Date(attempt.created_at).toLocaleString()}
              </td>
            </tr>
          ))}
          {attempts.length === 0 && (
            <tr>
              <td colSpan={6} className="px-5 py-8 text-center text-zinc-500">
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
