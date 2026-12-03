import { useId, useState, type FormEvent } from "react";
import { Plus, RefreshCw } from "lucide-react";

import type { CreatePaymentPayload } from "../../types/payment";

interface PaymentRequestFormProps {
  initialValues?: Partial<CreatePaymentPayload>;
  isSubmitting?: boolean;
  submitLabel?: string;
  submittingLabel?: string;
  onSubmit: (payload: CreatePaymentPayload) => void;
}

const inputClassName =
  "w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30";

function PaymentRequestForm({
  initialValues,
  isSubmitting = false,
  submitLabel = "Create Payment",
  submittingLabel = "Creating Payment...",
  onSubmit,
}: PaymentRequestFormProps) {
  const formId = useId();
  const [amount, setAmount] = useState(initialValues?.amount ?? "");
  const [currency, setCurrency] = useState(initialValues?.currency ?? "NPR");
  const [customerEmail, setCustomerEmail] = useState(
    initialValues?.customer_email ?? ""
  );
  const [description, setDescription] = useState(
    initialValues?.description ?? ""
  );
  const [idempotencyKey, setIdempotencyKey] = useState<string>(
    initialValues?.idempotency_key ?? crypto.randomUUID()
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({
      amount,
      currency,
      customer_email: customerEmail,
      description,
      idempotency_key: idempotencyKey,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-amount`} className="mb-2 block font-heading text-sm font-medium text-muted-foreground">
            Amount
          </label>
          <input
            id={`${formId}-amount`}
            type="number"
            min="0.01"
            step="0.01"
            required
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="1500.00"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-currency`} className="mb-2 block font-heading text-sm font-medium text-muted-foreground">
            Currency
          </label>
          <select
            id={`${formId}-currency`}
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
            className={inputClassName}
          >
            <option value="NPR">NPR</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
        </div>

        <div>
          <label htmlFor={`${formId}-email`} className="mb-2 block font-heading text-sm font-medium text-muted-foreground">
            Customer Email
          </label>
          <input
            id={`${formId}-email`}
            type="email"
            required
            value={customerEmail}
            onChange={(event) => setCustomerEmail(event.target.value)}
            placeholder="customer@example.com"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-description`} className="mb-2 block font-heading text-sm font-medium text-muted-foreground">
            Description
          </label>
          <input
            id={`${formId}-description`}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Payment for order #123"
            className={inputClassName}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-idempotency-key`} className="mb-2 block font-heading text-sm font-medium text-muted-foreground">
          Idempotency Key
        </label>
        <div className="flex gap-2">
          <input
            id={`${formId}-idempotency-key`}
            type="text"
            required
            maxLength={255}
            value={idempotencyKey}
            onChange={(event) => setIdempotencyKey(event.target.value)}
            placeholder="Enter your idempotency key"
            className="min-w-0 flex-1 rounded-lg border border-input bg-background px-4 py-3 font-mono text-xs text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
          />
          <button
            type="button"
            onClick={() => setIdempotencyKey(crypto.randomUUID())}
            className="flex shrink-0 items-center gap-2 rounded-lg border border-border px-3 font-heading text-sm text-secondary-foreground transition-colors hover:bg-secondary"
          >
            <RefreshCw size={15} />
            New key
          </button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Reuse the key to identify a repeated request. Maximum 255 characters.
        </p>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-heading text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <RefreshCw size={16} className="animate-spin" />
            {submittingLabel}
          </>
        ) : (
          <>
            <Plus size={16} />
            {submitLabel}
          </>
        )}
      </button>
    </form>
  );
}

export default PaymentRequestForm;
