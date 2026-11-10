export const STEPS = ["Contact", "Delivery", "Review"] as const;

interface CheckoutStepperProps {
  current: number;
}

export function CheckoutStepper({ current }: CheckoutStepperProps) {
  return (
    <ol
      className="flex items-center gap-2"
      aria-label={`Checkout progress: step ${current + 1} of ${STEPS.length}`}
    >
      {STEPS.map((label, i) => (
        <li key={label} className="flex flex-1 items-center gap-2">
          <span
            aria-current={i === current ? "step" : undefined}
            className={`price flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
              i < current
                ? "bg-success text-white"
                : i === current
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface text-muted"
            }`}
          >
            {i + 1}
          </span>
          <span
            className={`text-sm font-semibold ${
              i === current ? "text-foreground" : "text-muted"
            }`}
          >
            {label}
          </span>
          {i < STEPS.length - 1 && (
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-border"
            />
          )}
        </li>
      ))}
    </ol>
  );
}
