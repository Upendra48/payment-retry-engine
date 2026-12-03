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
            <article className="min-w-0 flex-1 rounded-xl border border-border bg-background p-4">
              <div
                className={`mb-3 inline-flex rounded-lg bg-secondary p-2.5 ${step.accent}`}
              >
                <Icon size={20} aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {step.detail}
              </p>
            </article>
            {index < steps.length - 1 && (
              <ArrowRight
                className="mx-auto shrink-0 rotate-90 text-muted-foreground md:rotate-0"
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
    accent: "text-sky-800 dark:text-sky-300",
  },
  {
    title: "Django REST API",
    detail: "Validates the request and applies idempotency rules.",
    icon: Server,
    accent: "text-primary",
  },
  {
    title: "Payment Service",
    detail: "Creates the payment and idempotency record, then calls the gateway.",
    icon: Workflow,
    accent: "text-orange-800 dark:text-orange-300",
  },
  {
    title: "Mock Payment Gateway",
    detail: "Returns a successful, retryable, or permanent failure result.",
    icon: CreditCard,
    accent: "text-emerald-800 dark:text-emerald-300",
  },
];

const schedulerFlow: ArchitectureStep[] = [
  {
    title: "Celery Beat",
    detail: "Publishes retry_due_payments every minute.",
    icon: Clock3,
    accent: "text-primary",
  },
  {
    title: "RabbitMQ",
    detail: "Queues the scheduled task for a worker.",
    icon: Network,
    accent: "text-orange-800 dark:text-orange-300",
  },
  {
    title: "Celery Worker",
    detail: "Runs retry_due_payments and finds due RETRYING payments.",
    icon: Server,
    accent: "text-sky-800 dark:text-sky-300",
  },
  {
    title: "PostgreSQL",
    detail: "Returns payments whose next_retry_at is due.",
    icon: Database,
    accent: "text-sky-800 dark:text-sky-300",
  },
];

const retryFlow: ArchitectureStep[] = [
  {
    title: "RabbitMQ",
    detail: "Receives one retry_payment_task message per due payment.",
    icon: Network,
    accent: "text-orange-800 dark:text-orange-300",
  },
  {
    title: "Celery Worker",
    detail: "Consumes the message and loads the payment by ID.",
    icon: Server,
    accent: "text-sky-800 dark:text-sky-300",
  },
  {
    title: "Retry Service",
    detail: "Calls the gateway again and records a new attempt.",
    icon: Workflow,
    accent: "text-primary",
  },
  {
    title: "Payment & Attempt Records",
    detail: "PostgreSQL stores the updated status and retry schedule.",
    icon: Database,
    accent: "text-sky-800 dark:text-sky-300",
  },
];

function Architecture() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-foreground">System Architecture</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          How payment requests are processed and how Celery Beat, RabbitMQ,
          and workers coordinate scheduled retries.
        </p>
      </header>

      <section
        aria-labelledby="request-flow-title"
        className="space-y-5 rounded-2xl border border-border bg-card p-5 md:p-6"
      >
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-sky-300">
            1 · Request lifecycle
          </p>
          <h2 id="request-flow-title" className="mt-2 text-lg font-semibold text-card-foreground">
            Initial payment processing
          </h2>
        </div>

        <FlowRow steps={requestFlow} />

        <p className="rounded-lg border border-sky-300/20 bg-sky-300/5 p-3 text-sm leading-6 text-card-foreground">
          Reusing a key with the same request replays the original payment.
          Reusing it with different payment details returns a conflict.
        </p>

        <div className="grid gap-3 border-t border-border pt-5 md:grid-cols-[1fr_auto_2fr] md:items-center">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
            <Database className="shrink-0 text-sky-800 dark:text-sky-300" size={20} />
            <div>
              <h3 className="font-heading font-semibold text-foreground">PostgreSQL</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Payments, idempotency keys, attempts, and retry times.
              </p>
            </div>
          </div>
          <ArrowRight
            className="mx-auto rotate-90 text-muted-foreground md:rotate-0"
            size={20}
            aria-hidden="true"
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-emerald-400/20 bg-emerald-400/5 p-3">
              <p className="font-heading text-sm font-semibold text-emerald-300">SUCCESS</p>
              <p className="mt-1 text-xs text-muted-foreground">Payment completed.</p>
            </div>
            <div className="rounded-lg border border-orange-400/20 bg-orange-400/5 p-3">
              <p className="font-heading text-sm font-semibold text-orange-300">RETRYING</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Retry time is stored for the scheduler.
              </p>
            </div>
            <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-3">
              <p className="font-heading text-sm font-semibold text-destructive">FAILED</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Permanent failure or retries exhausted.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="scheduler-flow-title"
        className="space-y-5 rounded-2xl border border-border bg-card p-5 md:p-6"
      >
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-primary">
            2 · Scheduled retry discovery
          </p>
          <h2 id="scheduler-flow-title" className="mt-2 text-lg font-semibold text-card-foreground">
            Beat schedules; a worker discovers due payments
          </h2>
        </div>

        <FlowRow steps={schedulerFlow} />

        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border bg-background/60 p-4 text-center sm:flex-row sm:text-left">
          <ArrowDown
            className="shrink-0 text-primary sm:rotate-[-90deg]"
            size={20}
            aria-hidden="true"
          />
          <p className="text-sm leading-6 text-card-foreground">
            For each due payment, <code className="text-primary">retry_due_payments</code>{" "}
            enqueues a <code className="text-primary">retry_payment_task(payment_id)</code>{" "}
            message back to RabbitMQ.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="retry-execution-title"
        className="space-y-5 rounded-2xl border border-border bg-card p-5 md:p-6"
      >
        <div>
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-orange-300">
            3 · Retry execution
          </p>
          <h2 id="retry-execution-title" className="mt-2 text-lg font-semibold text-card-foreground">
            Workers retry payments asynchronously
          </h2>
        </div>

        <FlowRow steps={retryFlow} />

        <p className="text-sm leading-6 text-muted-foreground">
          If another retryable failure occurs, the payment stays in{" "}
          <code className="text-primary">RETRYING</code> with a new{" "}
          <code className="text-primary">next_retry_at</code>. Beat will pick
          it up in a later schedule run.
        </p>
      </section>
    </div>
  );
}

export default Architecture;
