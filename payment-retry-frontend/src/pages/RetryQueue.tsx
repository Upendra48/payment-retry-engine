import { usePayments } from "../hooks/usePayments";
import RecentPayments from "../components/dashboard/RecentPayments";

function RetryQueue() {
  const { data, isLoading, isError, error } = usePayments({
    status: "RETRYING",
  });

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Loading retry queue...</p>;
  }

  if (isError) {
    return (
      <p role="alert" className="text-sm text-destructive">
        Failed to load retry queue:{" "}
        {error instanceof Error ? error.message : "Unknown error"}
      </p>
    );
  }

  const payments = data?.results ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Retry Queue</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {data?.count ?? 0} payments waiting for another processing attempt.
        </p>
      </div>

      {payments.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border bg-card px-5 py-8 text-center text-sm text-muted-foreground">
          No payments are currently waiting for retry.
        </p>
      ) : (
        <RecentPayments payments={payments} />
      )}
    </div>
  );
}

export default RetryQueue;