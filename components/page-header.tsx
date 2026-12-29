import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-col gap-4 border-b border-slate-200 bg-white px-5 py-4 lg:py-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
      <div>
        <div className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">{eyebrow}</div>
        <h1 className="mt-2 break-words text-2xl font-semibold tracking-tight sm:text-[30px] text-slate-950">{title}</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}
