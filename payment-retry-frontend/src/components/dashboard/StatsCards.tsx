
import {
  Wallet,
  CheckCircle2,
  RefreshCw,
  XCircle,
} from "lucide-react";

import type { PaymentAnalytics } from "../../types/payment";

interface StatsCardsProps {
  analytics: PaymentAnalytics;
}

function StatsCards({ analytics }: StatsCardsProps) {
  const stats = [
    {
      title: "Total Payments",
      value: analytics.total_payments,
      icon: Wallet,
      color: "text-sky-300",
      bg: "bg-sky-300/10",
      description: "All recorded payments",
    },
    {
      title: "Successful",
      value: analytics.successful_payments,
      icon: CheckCircle2,
      color: "text-emerald-300",
      bg: "bg-emerald-300/10",
      description: `${analytics.success_rate}% success rate`,
    },
    {
      title: "Retrying",
      value: analytics.retrying_payments,
      icon: RefreshCw,
      color: "text-orange-300",
      bg: "bg-orange-300/10",
      description: "Waiting for another attempt",
    },
    {
      title: "Failed",
      value: analytics.failed_payments,
      icon: XCircle,
      color: "text-destructive",
      bg: "bg-destructive/10",
      description: "Payments that did not complete",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/30"
          >
            <div className="flex items-center justify-between">
              <p className="font-heading text-sm font-medium text-muted-foreground">
                {stat.title}
              </p>

              <div className={`rounded-lg p-2.5 ${stat.bg}`}>
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>

            <h2 className="mt-4 font-heading text-3xl font-bold tabular-nums text-card-foreground">
              {stat.value}
            </h2>

            <p className="mt-2 text-xs text-muted-foreground">
              {stat.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default StatsCards;
