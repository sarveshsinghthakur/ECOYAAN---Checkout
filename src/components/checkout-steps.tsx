import Link from "next/link";

const steps = [
  { id: 1, label: "Cart", href: "/" },
  { id: 2, label: "Shipping", href: "/checkout/shipping" },
  { id: 3, label: "Payment", href: "/checkout/payment" },
];

interface CheckoutStepsProps {
  activeStep: 1 | 2 | 3;
}

export default function CheckoutSteps({ activeStep }: CheckoutStepsProps) {
  return (
    <nav aria-label="Checkout progress" className="card-enter rounded-2xl">
      <ol className="grid grid-cols-3 gap-2 sm:gap-3">
        {steps.map((step) => {
          const isCurrent = step.id === activeStep;
          const isCompleted = step.id < activeStep;

          return (
            <li key={step.id}>
              <Link
                href={step.href}
                className={`flex items-center justify-center gap-2 rounded-2xl border p-2.5 transition sm:justify-start sm:gap-3 sm:p-3 ${
                  isCurrent
                    ? "border-emerald-700 bg-emerald-700 text-white"
                    : isCompleted
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                      : "border-emerald-100 bg-white/90 text-slate-700"
                }`}
                aria-current={isCurrent ? "step" : undefined}
              >
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-semibold sm:h-7 sm:w-7 sm:text-sm ${
                    isCurrent
                      ? "bg-white/20 text-white"
                      : isCompleted
                        ? "bg-emerald-200 text-emerald-900"
                        : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {isCompleted ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    step.id
                  )}
                </span>
                <span className="text-xs font-medium sm:text-sm">{step.label}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
