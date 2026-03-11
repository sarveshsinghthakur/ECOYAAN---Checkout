import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="mx-auto grid min-h-[70dvh] w-full max-w-3xl place-items-center px-4 py-10 sm:px-6">
      <section className="card-enter w-full rounded-3xl border border-emerald-100 bg-white/90 p-6 text-center shadow-[0_20px_50px_-32px_rgba(0,0,0,0.5)] sm:p-8">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-2xl sm:h-16 sm:w-16 sm:text-3xl">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-emerald-700 sm:h-8 sm:w-8" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700 sm:mt-5">
          Order Confirmed
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-4xl">
          Order Successful!
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:mt-4 sm:text-base">
          Thanks for choosing sustainable products. Your payment was simulated
          successfully and the order has been placed.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-emerald-800 active:translate-y-0 sm:mt-7"
        >
          Back to Cart
        </Link>
      </section>
    </main>
  );
}
