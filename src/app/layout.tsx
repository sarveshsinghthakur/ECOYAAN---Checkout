import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { CheckoutProvider } from "@/context/checkout-context";
import { fetchCartData } from "@/lib/cart-data";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ecoyaan Checkout Flow",
  description: "A simplified checkout flow built with Next.js and React.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialCart = await fetchCartData();

  return (
    <html lang="en">
      <body className={`${manrope.variable} ${fraunces.variable} antialiased`}>
        <CheckoutProvider initialCart={initialCart}>{children}</CheckoutProvider>
      </body>
    </html>
  );
}
