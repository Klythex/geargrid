"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2 } from "lucide-react";

interface ThankYouModalProps {
  onClose: () => void;
}

export function ThankYouModal({ onClose }: ThankYouModalProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    buttonRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="thankyou-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div className="modal-in w-full max-w-sm rounded-(--radius-card) bg-surface p-8 text-center shadow-(--shadow-modal)">
        <CheckCircle2
          className="mx-auto h-14 w-14 text-success"
          aria-hidden="true"
        />
        <h2 id="thankyou-title" className="mt-4 font-heading text-xl font-bold">
          Thank you for your order
        </h2>
        <p className="mt-2 text-sm text-muted">
          We will contact you soon to confirm the details and payment.
        </p>
        <button
          ref={buttonRef}
          type="button"
          onClick={onClose}
          className="mt-6 w-full cursor-pointer rounded-(--radius-button) bg-primary py-3 font-semibold text-primary-foreground hover:bg-accent"
        >
          Back to the shop
        </button>
      </div>
    </div>
  );
}
