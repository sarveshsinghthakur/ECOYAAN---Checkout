import Image from "next/image";
import type { CartData } from "@/lib/cart-data";
import { getGrandTotal, getSubtotal } from "@/lib/cart-data";
import { resolveProductImage } from "@/lib/product-image";

interface OrderSummaryProps {
  cart: CartData;
  title?: string;
}

export function formatCurrency(amount: number) {
  return `Rs. ${amount.toLocaleString("en-IN")}`;
}

export default function OrderSummary({
  cart,
  title = "Order Summary",
}: OrderSummaryProps) {
  const subtotal = getSubtotal(cart.cartItems);
  const grandTotal = getGrandTotal(cart);

  return (
    <aside className="card-enter rounded-3xl border border-emerald-100 bg-white/90 p-5 shadow-[0_18px_45px_-30px_rgba(0,0,0,0.5)] sm:p-6">
      <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">{title}</h2>
      <ul className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
        {cart.cartItems.map((item) => (
          <li
            key={item.product_id}
            className="flex items-center gap-3 border-b border-emerald-50 pb-3 last:border-b-0 last:pb-0 sm:pb-4"
          >
            <Image
              src={resolveProductImage(item.image)}
              alt={item.product_name}
              width={64}
              height={64}
              className="h-12 w-12 shrink-0 rounded-xl border border-emerald-100 object-cover sm:h-16 sm:w-16"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-800">
                {item.product_name}
              </p>
              <p className="mt-1 text-xs text-slate-500">Qty: {item.quantity}</p>
            </div>
            <p className="whitespace-nowrap text-sm font-semibold text-slate-700">
              {formatCurrency(item.product_price * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-3 text-sm text-slate-700">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span>{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Shipping</span>
          <span>{formatCurrency(cart.shipping_fee)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Discount</span>
          <span>-{formatCurrency(cart.discount_applied)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-emerald-100 pt-3 text-base font-semibold text-slate-900">
          <span>Grand Total</span>
          <span>{formatCurrency(grandTotal)}</span>
        </div>
      </div>
    </aside>
  );
}
