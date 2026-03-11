"use client";

import Link from "next/link";
import Image from "next/image";
import CheckoutSteps from "@/components/checkout-steps";
import OrderSummary, { formatCurrency } from "@/components/order-summary";
import { useCheckout } from "@/context/checkout-context";
import { resolveProductImage } from "@/lib/product-image";

export default function CartScreen() {
  const { cart } = useCheckout();

  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        <section className="card-enter rounded-3xl border border-emerald-100 bg-white/80 p-5 shadow-[0_15px_45px_-35px_rgba(0,0,0,0.8)] sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">
            Ecoyaan
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-4xl">
            Review your cart
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:mt-3 sm:text-base">
            Confirm your items and totals before we collect your shipping details.
          </p>
        </section>

        <div className="mt-5 sm:mt-6">
          <CheckoutSteps activeStep={1} />
        </div>

        <section className="mt-5 grid items-start gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="card-enter rounded-3xl border border-emerald-100 bg-white/90 p-5 shadow-[0_18px_45px_-30px_rgba(0,0,0,0.5)] sm:p-6">
            <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
              Cart Items
            </h2>
            <ul className="mt-4 divide-y divide-emerald-50 sm:mt-5">
              {cart.cartItems.map((item) => (
                <li
                  key={item.product_id}
                  className="flex items-start gap-3 py-4 sm:items-center sm:gap-4"
                >
                  <Image
                    src={resolveProductImage(item.image)}
                    alt={item.product_name}
                    width={80}
                    height={80}
                    className="h-16 w-16 shrink-0 rounded-xl border border-emerald-100 object-cover sm:h-20 sm:w-20"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800 sm:text-base">
                      {item.product_name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                      Price: {formatCurrency(item.product_price)}
                    </p>
                    <p className="text-xs text-slate-500 sm:text-sm">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="whitespace-nowrap text-base font-semibold text-slate-900 sm:text-lg">
                    {formatCurrency(item.product_price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <OrderSummary cart={cart} />
        </section>
      </main>

      {/* Sticky Bottom Bar */}
      <div className="sticky-bar fixed bottom-0 left-0 right-0 z-50 border-t border-emerald-100 bg-white/95 shadow-[0_-4px_20px_-6px_rgba(0,0,0,0.08)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/checkout/shipping"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-emerald-800 active:translate-y-0"
          >
            Proceed to Checkout →
          </Link>
        </div>
      </div>
    </>
  );
}
