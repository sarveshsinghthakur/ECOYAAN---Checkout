# Ecoyaan Checkout Flow (MVP)

A simplified multi-step checkout flow built with React + Next.js App Router.

## Submission Links

- Repository: `<add-your-public-github-or-gitlab-link>`
- Deployed App: `<add-your-vercel-or-netlify-link>`

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Context API for checkout state

## Flow Implemented

1. Cart / Order Summary (`/`)
1. Shipping Address (`/checkout/shipping`)
1. Payment Confirmation (`/checkout/payment`)
1. Success State (`/checkout/success`)

## Architectural Choices

- SSR data fetching:
  - Implemented via an async Server Component layout (`src/app/layout.tsx`).
  - Mock cart data is fetched in `fetchCartData()` from `src/lib/cart-data.ts`.
  - `dynamic = "force-dynamic"` ensures request-time rendering.
- State management:
  - `CheckoutProvider` (`src/context/checkout-context.tsx`) stores cart + shipping address.
  - Shipping address is persisted in `localStorage` so it survives refresh.
- UI structure:
  - Reusable `CheckoutSteps` and `OrderSummary` components.
  - Mobile-first responsive layout using Tailwind utility classes.
- Form validation:
  - Required fields validation.
  - Email format check.
  - 10-digit phone validation.
  - 6-digit PIN validation.

## Project Structure

```text
src/
  app/
    page.tsx
    checkout/
      shipping/page.tsx
      payment/page.tsx
      success/page.tsx
  components/
    cart-screen.tsx
    shipping-form.tsx
    payment-screen.tsx
    order-summary.tsx
    checkout-steps.tsx
  context/
    checkout-context.tsx
  lib/
    cart-data.ts
```

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Deploy

This project is ready for Vercel deploy. After pushing to GitHub/GitLab:

1. Import the repo in Vercel.
1. Use default Next.js settings.
1. Deploy.
