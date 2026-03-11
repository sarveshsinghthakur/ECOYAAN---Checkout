"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CheckoutSteps from "@/components/checkout-steps";
import OrderSummary from "@/components/order-summary";
import { useCheckout } from "@/context/checkout-context";

export default function PaymentScreen() {
  const router = useRouter();
  const { cart, selectedAddress } = useCheckout();
  const [isPaying, setIsPaying] = useState(false);

  const handlePay = () => {
    setIsPaying(true);
    setTimeout(() => {
      router.push("/checkout/success");
    }, 1000);
  };

  if (!selectedAddress) {
    return (
      <main className="mx-auto grid min-h-[65vh] w-full max-w-4xl place-items-center px-4 py-10 sm:px-6">
        <section className="card-enter w-full rounded-3xl border border-amber-200 bg-white/90 p-5 text-center shadow-[0_18px_45px_-30px_rgba(0,0,0,0.5)] sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700">
            Address Missing
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-3xl">
            Add shipping details first
          </h1>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            We need your shipping information before confirming payment.
          </p>
          <Link
            href="/checkout/shipping"
            className="mt-6 inline-flex rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            Go to Shipping
          </Link>
        </section>
      </main>
    );
  }

  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        <section className="card-enter rounded-3xl border border-emerald-100 bg-white/80 p-5 shadow-[0_15px_45px_-35px_rgba(0,0,0,0.8)] sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">
            Payment
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-4xl">
            Confirm and pay securely
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:mt-3 sm:text-base">
            Verify your delivery address and complete your order.
          </p>
        </section>

        <div className="mt-5 sm:mt-6">
          <CheckoutSteps activeStep={3} />
        </div>

        <section className="mt-5 grid items-start gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="card-enter rounded-3xl border border-emerald-100 bg-white/90 p-5 shadow-[0_18px_45px_-30px_rgba(0,0,0,0.5)] sm:p-6">
            <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
              Delivering To
            </h2>

            <div className="mt-4 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold text-slate-900">
                  {selectedAddress.fullName}
                </p>
                <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
                  {selectedAddress.addressType}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-700">
                {selectedAddress.addressLine1}
                {selectedAddress.addressLine2
                  ? `, ${selectedAddress.addressLine2}`
                  : ""}
              </p>
              <p className="text-sm text-slate-700">
                {selectedAddress.city}, {selectedAddress.state} &ndash;{" "}
                {selectedAddress.pinCode}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                <span>📞 {selectedAddress.phoneNumber}</span>
                <span>✉️ {selectedAddress.email}</span>
              </div>
            </div>

            <h3 className="mt-6 text-lg font-semibold text-slate-900">
              Payment Method
            </h3>
            <div className="mt-3 rounded-2xl border border-emerald-100 bg-white p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-lg">
                  💳
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Simulated Payment
                  </p>
                  <p className="text-xs text-slate-500">
                    This is a demo &mdash; no real charge will be made
                  </p>
                </div>
              </div>
            </div>
          </div>

          <OrderSummary cart={cart} title="Final Order Summary" />
        </section>
      </main>

      {/* Sticky Bottom Bar */}
      <div className="sticky-bar fixed bottom-0 left-0 right-0 z-50 border-t border-emerald-100 bg-white/95 shadow-[0_-4px_20px_-6px_rgba(0,0,0,0.08)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/checkout/shipping"
            className="inline-flex items-center justify-center rounded-xl border border-emerald-200 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 sm:px-5 sm:py-3"
          >
            ← Edit Address
          </Link>
          <button
            type="button"
            onClick={handlePay}
            disabled={isPaying}
            className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-emerald-800 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 sm:px-5 sm:py-3"
          >
            {isPaying ? (
              <>
                <svg
                  className="mr-2 h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Processing...
              </>
            ) : (
              "Pay Securely 🔒"
            )}
          </button>
        </div>
      </div>
    </>
  );
}
