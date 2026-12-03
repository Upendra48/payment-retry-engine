import RecentPayments from "../components/dashboard/RecentPayments";
import StatsCards from "../components/dashboard/StatsCards";
import { usePaymentAnalytics } from "../hooks/usePaymentAnalytics";
import { usePayments } from "../hooks/usePayments";

function Dashboard() {
  const analytics = usePaymentAnalytics();
  const payments = usePayments();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Payment Overview</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Monitor payment processing and recent transaction activity.
        </p>
      </div>

      {analytics.isLoading ? (
        <p className="text-sm text-muted-foreground">Loading payment statistics...</p>
      ) : analytics.isError || !analytics.data ? (
        <p role="alert" className="text-sm text-destructive">
          Failed to load payment statistics
          {analytics.error instanceof Error
            ? `: ${analytics.error.message}`
            : "."}
        </p>
      ) : (
        <StatsCards analytics={analytics.data} />
      )}

      {payments.isLoading ? (
        <p className="text-sm text-muted-foreground">Loading recent payments...</p>
      ) : payments.isError || !payments.data ? (
        <p role="alert" className="text-sm text-destructive">
          Failed to load recent payments
          {payments.error instanceof Error
            ? `: ${payments.error.message}`
            : "."}
        </p>
      ) : (
        <RecentPayments payments={payments.data.results} />
      )}
    </div>
  );
}

export default Dashboard;