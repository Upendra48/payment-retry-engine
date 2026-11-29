import { Fragment } from "react";
import {
  ArrowDown,
  ArrowRight,
  Clock3,
  CreditCard,
  Database,
  Globe,
  Network,
  Server,
  Workflow,
  type LucideIcon,
} from "lucide-react";

interface ArchitectureStep {
  title: string;
  detail: string;
  icon: LucideIcon;
  accent: string;
}

function FlowRow({ steps }: { steps: ArchitectureStep[] }) {
  return (
    <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
      {steps.map((step, index) => {
        const Icon = step.icon;

        return (
          <Fragment key={step.title}>
            <article className="min-w-0 flex-1 rounded-xl border border-zinc-700 bg-zinc-950 p-4">
              <div
                className={`mb-3 inline-flex rounded-lg bg-zinc-900 p-2 ${step.accent}`}
              >
                <Icon size={19} aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                {step.detail}
              </p>
            </article>
            {index < steps.length - 1 && (
              <ArrowRight
                className="mx-auto shrink-0 rotate-90 text-zinc-600 md:rotate-0"
                size={20}
                aria-hidden="true"
              />
            )}
          </Fragment>
        );
      })}
    </div>
  );
}

const requestFlow: ArchitectureStep[] = [
  {
    title: "Client",
    detail: "Submits amount, customer details, and an idempotency key.",
    icon: Globe,
    accent: "text-sky-400",
  },
  {
    title: "Django REST API",
    detail: "Validates the request and applies idempotency rules.",
    icon: Server,
    accent: "text-blue-400",
  },
  {
    title: "Payment Service",
    detail: "Creates the payment and idempotency record, then calls the gateway.",
    icon: Workflow,
    accent: "text-violet-400",
  },
  {
    title: "Mock Payment Gateway",
    detail: "Returns a successful, retryable, or permanent failure result.",
    icon: CreditCard,
    accent: "text-emerald-400",
  },
];

const schedulerFlow: ArchitectureStep[] = [
  {
    title: "Celery Beat",
    detail: "Publishes retry_due_payments every minute.",
    icon: Clock3,
    accent: "text-amber-400",
  },
  {
    title: "RabbitMQ",
    detail: "Queues the scheduled task for a worker.",
    icon: Network,
    accent: "text-orange-400",
  },
  {
    title: "Celery Worker",
    detail: "Runs retry_due_payments and finds due RETRYING payments.",
    icon: Server,
    accent: "text-blue-400",
  },
  {
    title: "PostgreSQL",
    detail: "Returns payments whose next_retry_at is due.",
    icon: Database,
    accent: "text-sky-400",
  },
];

const retryFlow: ArchitectureStep[] = [
  {
    title: "RabbitMQ",
    detail: "Receives one retry_payment_task message per due payment.",
    icon: Network,
    accent: "text-orange-400",
  },
  {
    title: "Celery Worker",
    detail: "Consumes the message and loads the payment by ID.",
    icon: Server,
    accent: "text-blue-400",
  },
  {
    title: "Retry Service",
    detail: "Calls the gateway again and records a new attempt.",
    icon: Workflow,
    accent: "text-violet-400",
  },
  {
    title: "Payment & Attempt Records",
    detail: "PostgreSQL stores the updated status and retry schedule.",
    icon: Database,
    accent: "text-sky-400",
  },
];

function Architecture() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-white">System Architecture</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-400">
          How payment requests are processed and how Celery Beat, RabbitMQ,
          and workers coordinate scheduled retries.
        </p>
      </header>

      <section
        aria-labelledby="request-flow-title"
        className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 md:p-6"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            1 · Request lifecycle
          </p>
          <h2 id="request-flow-title" className="mt-2 text-lg font-semibold text-white">
            Initial payment processing
          </h2>
        </div>

        <FlowRow steps={requestFlow} />

        <p className="rounded-lg border border-blue-500/20 bg-blue-500/5 p-3 text-sm leading-6 text-zinc-300">
          Reusing a key with the same request replays the original payment.
          Reusing it with different payment details returns a conflict.
        </p>

        <div className="grid gap-3 border-t border-zinc-800 pt-5 md:grid-cols-[1fr_auto_2fr] md:items-center">
          <div className="flex items-center gap-3 rounded-xl border border-zinc-700 bg-zinc-950 p-4">
            <Database className="shrink-0 text-sky-400" size={20} />
            <div>
              <h3 className="font-semibold text-white">PostgreSQL</h3>
              <p className="mt-1 text-xs leading-5 text-zinc-400">
                Payments, idempotency keys, attempts, and retry times.
              </p>
            </div>
          </div>
          <ArrowRight
            className="mx-auto rotate-90 text-zinc-600 md:rotate-0"
            size={20}
            aria-hidden="true"
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
              <p className="text-sm font-semibold text-emerald-400">SUCCESS</p>
              <p className="mt-1 text-xs text-zinc-400">Payment completed.</p>
            </div>
            <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
              <p className="text-sm font-semibold text-amber-400">RETRYING</p>
              <p className="mt-1 text-xs text-zinc-400">
                Retry time is stored for the scheduler.
              </p>
            </div>
            <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3">
              <p className="text-sm font-semibold text-red-400">FAILED</p>
              <p className="mt-1 text-xs text-zinc-400">
                Permanent failure or retries exhausted.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="scheduler-flow-title"
        className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 md:p-6"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            2 · Scheduled retry discovery
          </p>
          <h2 id="scheduler-flow-title" className="mt-2 text-lg font-semibold text-white">
            Beat schedules; a worker discovers due payments
          </h2>
        </div>

        <FlowRow steps={schedulerFlow} />

        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-zinc-700 bg-zinc-950/60 p-4 text-center sm:flex-row sm:text-left">
          <ArrowDown
            className="shrink-0 text-amber-400 sm:rotate-[-90deg]"
            size={20}
            aria-hidden="true"
          />
          <p className="text-sm leading-6 text-zinc-300">
            For each due payment, <code className="text-amber-300">retry_due_payments</code>{" "}
            enqueues a <code className="text-amber-300">retry_payment_task(payment_id)</code>{" "}
            message back to RabbitMQ.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="retry-execution-title"
        className="space-y-5 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 md:p-6"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
            3 · Retry execution
          </p>
          <h2 id="retry-execution-title" className="mt-2 text-lg font-semibold text-white">
            Workers retry payments asynchronously
          </h2>
        </div>

        <FlowRow steps={retryFlow} />

        <p className="text-sm leading-6 text-zinc-400">
          If another retryable failure occurs, the payment stays in{" "}
          <code className="text-amber-300">RETRYING</code> with a new{" "}
          <code className="text-amber-300">next_retry_at</code>. Beat will pick
          it up in a later schedule run.
        </p>
      </section>
    </div>
  );
}

export default Architecture;
