"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import CheckoutSteps from "@/components/checkout-steps";
import OrderSummary from "@/components/order-summary";
import {
  ShippingAddress,
  useCheckout,
} from "@/context/checkout-context";

type FormData = Omit<ShippingAddress, "id">;
type FieldErrors = Partial<Record<keyof FormData, string>>;

const emptyForm: FormData = {
  fullName: "",
  email: "",
  phoneNumber: "",
  pinCode: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  addressType: "Home",
};

const addressTypeIcons: Record<string, string> = {
  Home: "🏠",
  Work: "🏢",
  Other: "📍",
};

export default function ShippingForm() {
  const router = useRouter();
  const {
    cart,
    addresses,
    selectedAddressId,
    addAddress,
    removeAddress,
    selectAddress,
  } = useCheckout();

  const [showForm, setShowForm] = useState(addresses.length === 0);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});

  const fields = useMemo(
    () => [
      { key: "fullName", label: "Full Name", placeholder: "Aarav Mehta" },
      { key: "email", label: "Email", placeholder: "aarav@example.com" },
      {
        key: "phoneNumber",
        label: "Phone Number",
        placeholder: "10-digit mobile number",
        inputMode: "numeric",
      },
      {
        key: "pinCode",
        label: "PIN Code",
        placeholder: "6-digit PIN",
        inputMode: "numeric",
      },
      {
        key: "addressLine1",
        label: "Address Line 1",
        placeholder: "House/Flat, Street, Area",
      },
      {
        key: "addressLine2",
        label: "Address Line 2 (Optional)",
        placeholder: "Landmark, Apartment, Suite",
      },
      { key: "city", label: "City", placeholder: "Bengaluru" },
      { key: "state", label: "State", placeholder: "Karnataka" },
    ],
    []
  );

  const validate = () => {
    const nextErrors: FieldErrors = {};

    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email.";
    }
    if (!/^\d{10}$/.test(form.phoneNumber))
      nextErrors.phoneNumber = "Phone number must be exactly 10 digits.";
    if (!/^\d{6}$/.test(form.pinCode))
      nextErrors.pinCode = "PIN code must be exactly 6 digits.";
    if (!form.addressLine1.trim())
      nextErrors.addressLine1 = "Address line 1 is required.";
    if (!form.city.trim()) nextErrors.city = "City is required.";
    if (!form.state.trim()) nextErrors.state = "State is required.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSaveAddress = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    addAddress({
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      addressLine1: form.addressLine1.trim(),
      addressLine2: form.addressLine2.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
    });
    setForm(emptyForm);
    setShowForm(false);
    setErrors({});
  };

  const handleContinue = () => {
    if (!selectedAddressId) return;
    router.push("/checkout/payment");
  };

  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        <section className="card-enter rounded-3xl border border-emerald-100 bg-white/80 p-5 shadow-[0_15px_45px_-35px_rgba(0,0,0,0.8)] sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">
            Shipping Details
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-4xl">
            Where should we deliver?
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:mt-3 sm:text-base">
            Select a saved address or add a new one to continue.
          </p>
        </section>

        <div className="mt-5 sm:mt-6">
          <CheckoutSteps activeStep={2} />
        </div>

        <section className="mt-5 grid items-start gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            {/* Saved Addresses */}
            {addresses.length > 0 && (
              <div className="card-enter rounded-3xl border border-emerald-100 bg-white/90 p-5 shadow-[0_18px_45px_-30px_rgba(0,0,0,0.5)] sm:p-6">
                <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                  Saved Addresses
                </h2>
                <div className="mt-4 space-y-3">
                  {addresses.map((addr) => (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => selectAddress(addr.id)}
                      className={`group relative w-full rounded-2xl border-2 p-4 text-left transition-all ${
                        selectedAddressId === addr.id
                          ? "border-emerald-600 bg-emerald-50/80 shadow-sm"
                          : "border-emerald-100 bg-white hover:border-emerald-300 hover:shadow-sm"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Radio indicator */}
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                            selectedAddressId === addr.id
                              ? "border-emerald-600"
                              : "border-slate-300"
                          }`}
                        >
                          {selectedAddressId === addr.id && (
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                          )}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-semibold text-slate-900 sm:text-base">
                              {addr.fullName}
                            </p>
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
                              {addressTypeIcons[addr.addressType]}{" "}
                              {addr.addressType}
                            </span>
                          </div>
                          <p className="mt-1 truncate text-sm text-slate-600">
                            {addr.addressLine1}
                            {addr.addressLine2
                              ? `, ${addr.addressLine2}`
                              : ""}
                          </p>
                          <p className="text-sm text-slate-600">
                            {addr.city}, {addr.state} &ndash; {addr.pinCode}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {addr.phoneNumber} &middot; {addr.email}
                          </p>
                        </div>

                        {/* Delete button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeAddress(addr.id);
                          }}
                          className="shrink-0 rounded-lg p-1.5 text-slate-400 opacity-0 transition hover:bg-rose-50 hover:text-rose-600 focus:opacity-100 group-hover:opacity-100"
                          aria-label={`Remove address for ${addr.fullName}`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </button>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add New Address Form */}
            {showForm ? (
              <form
                onSubmit={handleSaveAddress}
                noValidate
                className="card-enter rounded-3xl border border-emerald-100 bg-white/90 p-5 shadow-[0_18px_45px_-30px_rgba(0,0,0,0.5)] sm:p-6"
              >
                <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                  {addresses.length > 0
                    ? "Add New Address"
                    : "Enter Your Address"}
                </h2>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium text-slate-700">
                    Address Type
                    <select
                      value={form.addressType}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          addressType: e.target
                            .value as ShippingAddress["addressType"],
                        }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-emerald-100 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
                    >
                      <option value="Home">🏠 Home</option>
                      <option value="Work">🏢 Work</option>
                      <option value="Other">📍 Other</option>
                    </select>
                  </label>

                  {fields.map((field) => {
                    const key = field.key as keyof FormData;
                    const fieldError = errors[key];
                    const isWide =
                      field.key === "email" ||
                      field.key === "addressLine1" ||
                      field.key === "addressLine2";

                    return (
                      <label
                        key={field.key}
                        className={`text-sm font-medium text-slate-700 ${
                          isWide ? "sm:col-span-2" : ""
                        }`}
                      >
                        {field.label}
                        <input
                          type={field.key === "email" ? "email" : "text"}
                          inputMode={
                            field.inputMode as React.HTMLAttributes<HTMLInputElement>["inputMode"]
                          }
                          value={form[key]}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              [key]: e.target.value,
                            }))
                          }
                          placeholder={field.placeholder}
                          className={`mt-1.5 w-full rounded-xl border bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 ${
                            fieldError
                              ? "border-rose-400"
                              : "border-emerald-100"
                          }`}
                        />
                        {fieldError && (
                          <span className="mt-1 block text-xs text-rose-600">
                            {fieldError}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
                  {addresses.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowForm(false);
                        setErrors({});
                        setForm(emptyForm);
                      }}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-emerald-800 active:translate-y-0"
                  >
                    Save Address
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="card-enter flex w-full items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-emerald-200 bg-white/60 p-5 text-sm font-semibold text-emerald-700 transition hover:border-emerald-400 hover:bg-emerald-50/50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                    clipRule="evenodd"
                  />
                </svg>
                Add New Address
              </button>
            )}
          </div>

          <OrderSummary cart={cart} />
        </section>
      </main>

      {/* Sticky Bottom Bar */}
      <div className="sticky-bar fixed bottom-0 left-0 right-0 z-50 border-t border-emerald-100 bg-white/95 shadow-[0_-4px_20px_-6px_rgba(0,0,0,0.08)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-emerald-200 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 sm:px-5 sm:py-3"
          >
            ← Back
          </Link>
          <button
            type="button"
            onClick={handleContinue}
            disabled={!selectedAddressId}
            className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-emerald-800 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 sm:px-5 sm:py-3"
          >
            Continue to Payment →
          </button>
        </div>
      </div>
    </>
  );
}
