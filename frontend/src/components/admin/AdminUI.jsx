import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * Shared building blocks for the admin sub-pages, matching the dashboard look.
 * Headings carry inline font sizes because globals.css sets unlayered h1-h3
 * sizes that outrank Tailwind utilities.
 */

export const pillPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-accent-600 hover:bg-accent-700 text-white px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed";

export const pillSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-primary-200 bg-white text-primary-800 hover:border-accent-500 hover:text-accent-700 px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer";

export const iconBtn =
  "inline-flex items-center justify-center rounded-lg p-2 text-secondary-400 transition-colors cursor-pointer";

export const labelClass = "block text-xs font-semibold uppercase tracking-wider text-secondary-600 mb-1.5";

export const fileInputClass =
  "block w-full text-sm text-secondary-600 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-primary-50 file:text-primary-700 file:font-semibold file:text-xs hover:file:bg-primary-100 file:cursor-pointer cursor-pointer";

export function initials(name = "") {
  return (
    String(name)
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "?"
  );
}

export function PageHeader({ eyebrow, title, description, actions, backHref, backLabel = "Back" }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
      <div className="flex items-start gap-3 min-w-0">
        {backHref && (
          <Link
            href={backHref}
            aria-label={backLabel}
            title={backLabel}
            className="mt-1 shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border border-secondary-200 bg-white text-primary-800 hover:border-accent-500 hover:text-accent-700 transition-colors"
          >
            <ArrowLeft size={16} />
          </Link>
        )}
        <div className="min-w-0">
          {eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-700">{eyebrow}</p>
          )}
          <h1 className="font-heading font-bold text-primary-800 tracking-tight mt-1" style={{ fontSize: "1.5rem" }}>
            {title}
          </h1>
          {description && <p className="text-sm text-secondary-500 mt-1">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>}
    </div>
  );
}

const CHIP_TONES = {
  primary: "bg-primary-50 text-primary-700",
  accent: "bg-accent-50 text-accent-800",
  signal: "bg-signal-50 text-signal-700",
  neutral: "bg-white text-secondary-600 border border-secondary-200",
};

/** A row of small count chips, e.g. "12 Total · 3 Unread". */
export function StatChips({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((it) => (
        <span
          key={it.label}
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium ${CHIP_TONES[it.tone || "neutral"]}`}
        >
          <span className="font-heading font-bold text-sm tabular-nums">{it.value}</span>
          {it.label}
        </span>
      ))}
    </div>
  );
}

export function Card({ className = "", children }) {
  return <section className={`rounded-2xl bg-white border border-secondary-200 shadow-card ${className}`}>{children}</section>;
}

export function SkeletonBlock({ className = "" }) {
  return <div className={`animate-pulse rounded-2xl bg-white border border-secondary-200 ${className}`} />;
}

export function SkeletonList({ count = 4, className = "h-[92px]" }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonBlock key={i} className={className} />
      ))}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <Card className="flex flex-col items-center text-center px-6 py-14">
      <span className="w-12 h-12 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
        <Icon size={22} strokeWidth={1.7} />
      </span>
      <p className="font-heading font-semibold text-primary-800 mt-3">{title}</p>
      {text && <p className="text-sm text-secondary-500 mt-1 max-w-[320px]">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </Card>
  );
}

/** Titled group inside a form card. */
export function FormSection({ title, hint, children }) {
  return (
    <div className="px-6 sm:px-8 py-6 space-y-5">
      {(title || hint) && (
        <div>
          {title && (
            <h2 className="font-heading font-bold text-primary-800" style={{ fontSize: "1rem" }}>
              {title}
            </h2>
          )}
          {hint && <p className="text-xs text-secondary-500 mt-0.5">{hint}</p>}
        </div>
      )}
      {children}
    </div>
  );
}

export function FormError({ message }) {
  if (!message) return null;
  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      {message}
    </div>
  );
}

/** Checkbox styled as a toggle row. Keeps a real checkbox for behaviour. */
export function CheckboxRow({ id, checked, onChange, label, hint }) {
  return (
    <label
      htmlFor={id}
      className="flex items-start gap-3 rounded-xl border border-secondary-200 bg-secondary-50 px-4 py-3.5 cursor-pointer hover:border-accent-300 transition-colors"
    >
      <input type="checkbox" id={id} checked={checked} onChange={onChange} className="mt-0.5 w-4 h-4 accent-accent-600 cursor-pointer" />
      <span>
        <span className="block text-sm font-semibold text-primary-800">{label}</span>
        {hint && <span className="block text-xs text-secondary-500 mt-0.5">{hint}</span>}
      </span>
    </label>
  );
}
