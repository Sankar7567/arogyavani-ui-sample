"use client";

import Link from "next/link";
import {
  ArrowRight,
} from "lucide-react";

/* --------------------------------------------------------------
   Section header block — matches OverviewShowcase / page headings
   -------------------------------------------------------------- */
export interface SectionHeadProps {
  label: string;
  title: string;
  description?: string;
  cta?: { label: string; href: string };
}

export function SectionHead({
  label,
  title,
  description,
  cta,
}: SectionHeadProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="space-y-1.5">
        <p className="text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--accent)]">
          {label}
        </p>
        <h2 className="text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.06] tracking-[-0.025em] font-semibold">
          {title}
        </h2>
        {description && (
          <p className="text-[0.98rem] leading-[1.6] text-[var(--muted)] max-w-[54ch]">
            {description}
          </p>
        )}
      </div>
      {cta && (
        <Link href={cta.href} className="ui-btn ui-btn-primary shrink-0">
          {cta.label}
          <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

/* --------------------------------------------------------------
   Stat tile — matches OverviewSanjeevaniBand key figures
   -------------------------------------------------------------- */
export interface StatTileProps {
  value: string;
  label: string;
  subtext?: string;
  accent?: "teal" | "emerald" | "amber" | "rose";
}

export function StatTile({
  value,
  label,
  subtext,
  accent = "teal",
}: StatTileProps) {
  const accentMap = {
    teal: { bg: "bg-teal-50/70", text: "text-teal-600", border: "border-teal-200/60" },
    emerald: { bg: "bg-emerald-50/70", text: "text-emerald-700", border: "border-emerald-200/60" },
    amber: { bg: "bg-amber-50/70", text: "text-amber-600", border: "border-amber-200/60" },
    rose: { bg: "bg-rose-50/70", text: "text-rose-700", border: "border-rose-200/60" },
  };
  const a = accentMap[accent];
  return (
    <div className="rounded-3xl p-5 sm:p-6 border border-[var(--hairline)] bg-white shadow-sm space-y-2">
      <div className="flex items-end gap-1">
        <span className="text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-none tabular-nums text-[var(--ink)]">
          {value}
        </span>
      </div>
      <p className="text-[0.85rem] leading-[1.5] text-[var(--muted)] max-w-[34ch]">
        {label}
      </p>
      {subtext && (
        <p className={`text-[0.72rem] font-semibold leading-tight ${a.text} ${a.bg} ${a.border} border rounded-xl px-2.5 py-1 inline-block`}>
          {subtext}
        </p>
      )}
    </div>
  );
}

/* --------------------------------------------------------------
   Feature card — matches CAPABILITIES cards on home page
   -------------------------------------------------------------- */
export interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  detail: string;
  tag?: string;
  href: string;
  accent?: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  detail,
  tag,
  href,
  accent = "var(--accent)",
}: FeatureCardProps) {
  return (
    <Link
      href={href}
      className="fluid-card fluid-card-hover block h-full p-7 space-y-3.5"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="h-11 w-11 rounded-2xl flex items-center justify-center" style={{ backgroundColor: "rgba(11,110,114,0.08)" }}>
          <Icon className="h-5 w-5" aria-hidden="true" style={{ color: accent }} />
        </div>
        {tag && (
          <span className="text-[0.72rem] font-semibold px-2.5 py-1 rounded-full" style={{ backgroundColor: "rgba(11,110,114,0.12)", color: accent }}>
            {tag}
          </span>
        )}
      </div>
      <h3 className="text-[1.22rem] leading-[1.22] tracking-[-0.015em] font-semibold text-[var(--ink)]">
        {title}
      </h3>
      <p className="text-[0.94rem] leading-[1.58] text-[var(--muted)]">{detail}</p>
    </Link>
  );
}

/* --------------------------------------------------------------
   Badge / chip
   -------------------------------------------------------------- */
export function Badge({
  children,
  variant = "subtle",
}: {
  children: React.ReactNode;
  variant?: "subtle" | "solid" | "outline";
}) {
  const base =
    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.72rem] font-semibold whitespace-nowrap";
  const styles: Record<string, string> = {
    subtle:
      "bg-[var(--surface-tint)] text-[var(--accent-strong)] border border-[var(--hairline)]",
    solid:
      "bg-[var(--accent)] text-white shadow-[0_8px_20px_-8px_rgba(11,110,114,0.45)]",
    outline:
      "border border-[var(--hairline)] text-[var(--muted)] bg-white",
  };
  return <span className={`${base} ${styles[variant]}`}>{children}</span>;
}

/* --------------------------------------------------------------
   List item row with leading dot
   -------------------------------------------------------------- */
export function ListItem({ text, icon }: { text: string; icon?: React.ElementType }) {
  const Icon = icon;
  return (
    <li className="flex items-start gap-3 text-[0.94rem] leading-[1.6] text-[var(--ink)] py-2">
      {Icon && (
        <div className="flex shrink-0 mt-1.5">
          <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
        </div>
      )}
      <span>{text}</span>
    </li>
  );
}

/* --------------------------------------------------------------
   Two-col split layout helper (image/svg left, content right)
   -------------------------------------------------------------- */
export function TwoColSplit({
  left,
  right,
  reverse = false,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center ${reverse ? "lg:flex lg:flex-row-reverse" : ""}`}>
      <div className="lg:col-span-5 min-w-0">{left}</div>
      <div className="lg:col-span-7 space-y-5">{right}</div>
    </div>
  );
}

/* --------------------------------------------------------------
   Fluid card wrapper with header
   -------------------------------------------------------------- */
export function Card({
  children,
  header,
  className = "",
}: {
  children: React.ReactNode;
  header?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`fluid-card p-7 sm:p-8 space-y-5 ${className}`}>
      {header && <div className="mb-2">{header}</div>}
      {children}
    </div>
  );
}

/* --------------------------------------------------------------
   Alert pill (ok / warn / crit) matching clinical tokens
   -------------------------------------------------------------- */
export function AlertPill({
  level,
  children,
}: {
  level: "ok" | "warn" | "crit";
  children: React.ReactNode;
}) {
  const map: Record<string, { bg: string; ink: string; dot: string }> = {
    ok: { bg: "--ok-bg", ink: "--ok-ink", dot: "#115e38" },
    warn: { bg: "--warn-bg", ink: "--warn-ink", dot: "#8a3d0a" },
    crit: { bg: "--crit-bg", ink: "--crit-ink", dot: "#9e1b32" },
  };
  const m = map[level];
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.8rem] font-semibold border ${m.bg} text-[var(${m.ink})] border-[var(--hairline)]`}>
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: `var(${m.dot})` }} aria-hidden="true" />
      {children}
    </span>
  );
}

/* --------------------------------------------------------------
   Heatmap grid cell
   -------------------------------------------------------------- */
export function HeatmapCell({ intensity, label }: { intensity: number; label?: string }) {
  const level = Math.min(4, Math.max(0, Math.round(intensity / 25)));
  const fills = ["#e7f5f2", "#bfe3dd", "#8cc9c2", "#5ba8a0", "#2e7d7a"];
  const fill = fills[level];
  return (
    <div
      className="flex flex-col items-center gap-1"
      title={label ? `${label} — intensity ${intensity}%` : `Intensity ${intensity}%`}
    >
      <div
        className="w-6 h-6 rounded-sm"
        style={{ backgroundColor: fill }}
        aria-label={label ? `${label}: ${intensity}%` : undefined}
      />
      {label && <span className="text-[0.62rem] leading-none text-[var(--muted)]">{label}</span>}
    </div>
  );
}

/* --------------------------------------------------------------
   Empty state
   -------------------------------------------------------------- */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="fluid-panel p-12 sm:p-16 text-center space-y-4">
      <div className="h-16 w-16 rounded-3xl bg-[var(--surface-tint)] flex items-center justify-center mx-auto mb-2">
        <Icon className="h-7 w-7 text-[var(--accent)]" aria-hidden="true" />
      </div>
      <h3 className="text-[1.35rem] font-semibold tracking-[-0.01em]">{title}</h3>
      <p className="text-[0.96rem] text-[var(--muted)] max-w-[42ch] mx-auto leading-[1.6]">
        {description}
      </p>
      {action && (
        <Link href={action.href} className="ui-btn ui-btn-primary inline-block">
          {action.label}
          <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
