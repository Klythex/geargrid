interface LegalPageProps {
  title: string;
  updated: string;
  children: React.ReactNode;
}

export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 pb-8">
      <p className="rounded-(--radius-input) bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800">
        TEMPLATE - lawyer review required before commercial use
      </p>
      <h1 className="mt-4 font-heading text-3xl font-bold">{title}</h1>
      <p className="mt-1 text-sm text-muted">Last updated: {updated}</p>
      <div className="legal-body mt-6 flex flex-col gap-4 text-[15px] leading-relaxed [&_h2]:mt-4 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:ps-6 [&_ul]:space-y-1">
        {children}
      </div>
    </div>
  );
}
