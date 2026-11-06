"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const CONSENT_KEY = "gg-cookie-notice";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(CONSENT_KEY)) setVisible(true);
  }, []);

  if (!visible) return null;

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, "acknowledged");
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-0 bottom-0 z-40 p-4"
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-3 rounded-(--radius-card) bg-surface p-4 shadow-(--shadow-modal) sm:flex-row sm:items-center">
        <p className="flex-1 text-sm">
          This site uses no analytics or tracking cookies. Your cart is stored
          only in your browser.{" "}
          <Link href="/legal/privacy/" className="text-accent hover:underline">
            Privacy policy
          </Link>
        </p>
        <button
          type="button"
          onClick={accept}
          className="cursor-pointer rounded-(--radius-button) bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-accent"
        >
          OK
        </button>
      </div>
    </div>
  );
}
