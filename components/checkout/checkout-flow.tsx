"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { ShoppingCart } from "lucide-react";
import {
  useCartStore,
  cartTotalCents,
  useCartHydrated,
} from "@/lib/cart-store";
import { formatPrice } from "@/lib/catalog";
import { startCheckout } from "@/lib/checkout";
import { CheckoutStepper, STEPS } from "./checkout-stepper";
import { FieldInput } from "./field-input";
import { ThankYouModal } from "./thank-you-modal";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  city: string;
  street: string;
  postalCode: string;
}

type FieldName = keyof FormValues;

const EMPTY_FORM: FormValues = {
  name: "",
  email: "",
  phone: "",
  city: "",
  street: "",
  postalCode: "",
};

const STEP_FIELDS: Record<number, FieldName[]> = {
  0: ["name", "email", "phone"],
  1: ["city", "street", "postalCode"],
};

function validateField(field: FieldName, value: string): string | null {
  const v = value.trim();
  switch (field) {
    case "name":
      return v.length >= 2 ? null : "Enter your full name";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        ? null
        : "Enter a valid email address";
    case "phone":
      return /^\+?[\d\s-]{7,16}$/.test(v)
        ? null
        : "Enter a valid phone number";
    case "city":
      return v.length >= 2 ? null : "Enter your city";
    case "street":
      return v.length >= 4 ? null : "Enter street and house number";
    case "postalCode":
      return /^(LV-)?\d{4}$/i.test(v)
        ? null
        : "Enter a Latvian postal code, e.g. LV-1001";
  }
}

export function CheckoutFlow() {
  const { items, clear } = useCartStore();
  const hydrated = useCartHydrated();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  if (!hydrated) return null;

  if (items.length === 0 && !done) {
    return (
      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        <ShoppingCart className="h-10 w-10 text-muted" aria-hidden="true" />
        <p className="font-semibold">Your cart is empty</p>
        <Link
          href="/shop/"
          className="text-sm font-semibold text-accent hover:underline"
        >
          Browse the catalog
        </Link>
      </div>
    );
  }

  const total = cartTotalCents(items);

  const setValue = (field: FieldName, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validateStep = (s: number): boolean => {
    const fields = STEP_FIELDS[s] ?? [];
    const next: Partial<Record<FieldName, string>> = {};
    for (const f of fields) {
      const err = validateField(f, form[f]);
      if (err) next[f] = err;
    }
    setErrors(next);
    const firstInvalid = fields.find((f) => next[f]);
    if (firstInvalid) {
      document.getElementById(`field-${firstInvalid}`)?.focus();
      return false;
    }
    return true;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    sectionRef.current?.scrollIntoView({ block: "start" });
  };

  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const placeOrder = async () => {
    setSubmitting(true);
    await startCheckout({
      contact: { name: form.name, email: form.email, phone: form.phone },
      delivery: {
        city: form.city,
        street: form.street,
        postalCode: form.postalCode,
        country: "LV",
      },
      items,
      totalCents: total,
      currency: "EUR",
    });
    setSubmitting(false);
    setDone(true);
  };

  const closeThankYou = () => {
    clear();
    window.location.href = "/";
  };

  return (
    <div ref={sectionRef} className="mt-6">
      <CheckoutStepper current={step} />

      {step === 0 && (
        <form
          className="mt-6 flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            goNext();
          }}
          noValidate
        >
          <FieldInput
            id="field-name"
            label="Full name"
            autoComplete="name"
            value={form.name}
            error={errors.name}
            onChange={(v) => setValue("name", v)}
          />
          <FieldInput
            id="field-email"
            label="Email"
            type="email"
            autoComplete="email"
            value={form.email}
            error={errors.email}
            onChange={(v) => setValue("email", v)}
          />
          <FieldInput
            id="field-phone"
            label="Phone"
            type="tel"
            autoComplete="tel"
            placeholder="+371 ..."
            value={form.phone}
            error={errors.phone}
            onChange={(v) => setValue("phone", v)}
          />
          <button
            type="submit"
            className="mt-2 cursor-pointer rounded-(--radius-button) bg-primary py-3 font-semibold text-primary-foreground hover:bg-accent"
          >
            Continue to delivery
          </button>
        </form>
      )}

      {step === 1 && (
        <form
          className="mt-6 flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            goNext();
          }}
          noValidate
        >
          <p className="rounded-(--radius-input) bg-surface px-4 py-3 text-sm text-muted">
            Delivery is available within Latvia only.
          </p>
          <FieldInput
            id="field-city"
            label="City"
            autoComplete="address-level2"
            value={form.city}
            error={errors.city}
            onChange={(v) => setValue("city", v)}
          />
          <FieldInput
            id="field-street"
            label="Street and house number"
            autoComplete="street-address"
            value={form.street}
            error={errors.street}
            onChange={(v) => setValue("street", v)}
          />
          <FieldInput
            id="field-postalCode"
            label="Postal code"
            autoComplete="postal-code"
            placeholder="LV-1001"
            value={form.postalCode}
            error={errors.postalCode}
            onChange={(v) => setValue("postalCode", v)}
          />
          <div className="mt-2 flex gap-3">
            <button
              type="button"
              onClick={goBack}
              className="flex-1 cursor-pointer rounded-(--radius-button) border border-border bg-surface py-3 font-semibold hover:bg-background"
            >
              Back
            </button>
            <button
              type="submit"
              className="flex-1 cursor-pointer rounded-(--radius-button) bg-primary py-3 font-semibold text-primary-foreground hover:bg-accent"
            >
              Review order
            </button>
          </div>
        </form>
      )}

      {step === 2 && (
        <div className="mt-6">
          <ul className="divide-y divide-border rounded-(--radius-card) bg-surface px-4 shadow-(--shadow-card)">
            {items.map((item) => (
              <li key={item.sku} className="flex items-center gap-3 py-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-(--radius-input) border border-border bg-white">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-semibold">
                    {item.name}
                  </p>
                  <p className="text-xs text-muted">
                    {item.variantLabel ? `${item.variantLabel} · ` : ""}
                    qty {item.qty}
                  </p>
                </div>
                <span className="price text-sm font-bold">
                  {formatPrice({
                    amount: item.priceCents * item.qty,
                    currency: item.currency,
                  })}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 rounded-(--radius-card) bg-surface p-4 text-sm shadow-(--shadow-card)">
            <div className="flex justify-between py-1">
              <dt className="text-muted">Contact</dt>
              <dd className="text-right font-semibold">
                {form.name}
                <br />
                {form.email} · {form.phone}
              </dd>
            </div>
            <div className="flex justify-between border-t border-border py-1 pt-2">
              <dt className="text-muted">Delivery</dt>
              <dd className="text-right font-semibold">
                {form.street}, {form.city}, {form.postalCode.toUpperCase()},
                Latvia
              </dd>
            </div>
            <div className="flex justify-between border-t border-border py-1 pt-2">
              <dt className="text-muted">Total (incl. VAT)</dt>
              <dd className="price font-heading text-lg font-bold">
                {formatPrice({ amount: total, currency: "EUR" })}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex gap-3">
            <button
              type="button"
              onClick={goBack}
              className="flex-1 cursor-pointer rounded-(--radius-button) border border-border bg-surface py-3 font-semibold hover:bg-background"
            >
              Back
            </button>
            <button
              type="button"
              onClick={placeOrder}
              disabled={submitting}
              data-payment-integration="pending"
              className="flex-1 cursor-pointer rounded-(--radius-button) bg-primary py-3 font-semibold text-primary-foreground hover:bg-accent disabled:cursor-default disabled:opacity-50"
            >
              {submitting ? "Placing order..." : "Place order"}
            </button>
          </div>
        </div>
      )}

      {done && <ThankYouModal onClose={closeThankYou} />}
    </div>
  );
}
