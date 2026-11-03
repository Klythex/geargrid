interface LogoProps {
  className?: string;
}

/** GearGrid brand mark: a bento-grid badge in brand purple. */
export function LogoMark({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="2" width="60" height="60" rx="14" fill="var(--primary)" />
      <rect x="16" y="16" width="14" height="14" rx="3.5" fill="#ffffff" />
      <circle cx="41" cy="23" r="7" fill="#ffffff" />
      <rect x="16" y="34" width="14" height="14" rx="3.5" fill="#ffffff" />
      <rect x="34" y="34" width="14" height="14" rx="3.5" fill="#ffffff" />
    </svg>
  );
}

/** Full logo lockup: mark + wordmark. */
export function Logo({ className }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <LogoMark className="h-7 w-7 shrink-0" />
      <span className="font-heading text-xl font-bold tracking-tight">
        Gear<span className="text-primary">Grid</span>
      </span>
    </span>
  );
}
