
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
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      description: "All recorded payments",
    },
    {
      title: "Successful",
      value: analytics.successful_payments,
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      description: `${analytics.success_rate}% success rate`,
    },
    {
      title: "Retrying",
      value: analytics.retrying_payments,
      icon: RefreshCw,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      description: "Waiting for another attempt",
    },
    {
      title: "Failed",
      value: analytics.failed_payments,
      icon: XCircle,
      color: "text-red-400",
      bg: "bg-red-400/10",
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
            className="rounded-xl border border-zinc-800 bg-zinc-900 p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-zinc-400">
                {stat.title}
              </p>

              <div className={`rounded-lg p-2 ${stat.bg}`}>
                <Icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-white">
              {stat.value}
            </h2>

            <p className="mt-2 text-xs text-zinc-500">
              {stat.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default StatsCards;
