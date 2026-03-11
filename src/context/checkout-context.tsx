"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartData } from "@/lib/cart-data";

const STORAGE_KEY = "ecoyaan-checkout-data";

export type AddressType = "Home" | "Work" | "Other";

export interface ShippingAddress {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  pinCode: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  addressType: AddressType;
}

interface StoredData {
  addresses: ShippingAddress[];
  selectedAddressId: string | null;
}

interface CheckoutContextValue {
  cart: CartData;
  addresses: ShippingAddress[];
  selectedAddress: ShippingAddress | null;
  selectedAddressId: string | null;
  addAddress: (address: Omit<ShippingAddress, "id">) => string;
  removeAddress: (id: string) => void;
  selectAddress: (id: string | null) => void;
  shippingAddress: ShippingAddress | null;
}

const CheckoutContext = createContext<CheckoutContextValue | undefined>(
  undefined
);

function generateId(): string {
  return `addr_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function normalizeAddress(value: unknown): ShippingAddress | null {
  if (!value || typeof value !== "object") return null;
  const c = value as Record<string, unknown>;

  const requiredKeys = [
    "fullName",
    "email",
    "phoneNumber",
    "pinCode",
    "city",
    "state",
  ];
  const hasAll = requiredKeys.every(
    (k) => typeof c[k] === "string" && (c[k] as string).trim().length > 0
  );
  if (!hasAll) return null;

  const addressType =
    c.addressType === "Work" || c.addressType === "Other"
      ? c.addressType
      : "Home";

  return {
    id: typeof c.id === "string" && c.id.length > 0 ? c.id : generateId(),
    fullName: (c.fullName as string).trim(),
    email: (c.email as string).trim(),
    phoneNumber: (c.phoneNumber as string).trim(),
    pinCode: (c.pinCode as string).trim(),
    addressLine1:
      typeof c.addressLine1 === "string" ? c.addressLine1.trim() : "",
    addressLine2:
      typeof c.addressLine2 === "string" ? c.addressLine2.trim() : "",
    city: (c.city as string).trim(),
    state: (c.state as string).trim(),
    addressType,
  };
}

function loadStoredData(): StoredData {
  if (typeof window === "undefined")
    return { addresses: [], selectedAddressId: null };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Migrate from old single-address storage key
      const oldRaw = window.localStorage.getItem("ecoyaan-checkout-shipping");
      if (oldRaw) {
        const addr = normalizeAddress(JSON.parse(oldRaw));
        if (addr) {
          const data: StoredData = {
            addresses: [addr],
            selectedAddressId: addr.id,
          };
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
          window.localStorage.removeItem("ecoyaan-checkout-shipping");
          return data;
        }
      }
      return { addresses: [], selectedAddressId: null };
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object")
      return { addresses: [], selectedAddressId: null };

    const addresses = Array.isArray(parsed.addresses)
      ? (parsed.addresses
          .map(normalizeAddress)
          .filter(Boolean) as ShippingAddress[])
      : [];
    const selectedAddressId =
      typeof parsed.selectedAddressId === "string"
        ? parsed.selectedAddressId
        : null;

    return { addresses, selectedAddressId };
  } catch {
    return { addresses: [], selectedAddressId: null };
  }
}

interface CheckoutProviderProps {
  initialCart: CartData;
  children: React.ReactNode;
}

export function CheckoutProvider({
  initialCart,
  children,
}: CheckoutProviderProps) {
  const [addresses, setAddresses] = useState<ShippingAddress[]>(
    () => loadStoredData().addresses
  );
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    () => loadStoredData().selectedAddressId
  );

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ addresses, selectedAddressId })
    );
  }, [addresses, selectedAddressId]);

  const selectedAddress = useMemo(
    () => addresses.find((a) => a.id === selectedAddressId) ?? null,
    [addresses, selectedAddressId]
  );

  const addAddress = useCallback(
    (address: Omit<ShippingAddress, "id">): string => {
      const id = generateId();
      setAddresses((prev) => [...prev, { ...address, id }]);
      setSelectedAddressId(id);
      return id;
    },
    []
  );

  const removeAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    setSelectedAddressId((prev) => (prev === id ? null : prev));
  }, []);

  const selectAddress = useCallback((id: string | null) => {
    setSelectedAddressId(id);
  }, []);

  const value = useMemo(
    () => ({
      cart: initialCart,
      addresses,
      selectedAddress,
      selectedAddressId,
      addAddress,
      removeAddress,
      selectAddress,
      shippingAddress: selectedAddress,
    }),
    [
      initialCart,
      addresses,
      selectedAddress,
      selectedAddressId,
      addAddress,
      removeAddress,
      selectAddress,
    ]
  );

  return (
    <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error("useCheckout must be used within CheckoutProvider");
  }
  return context;
}
