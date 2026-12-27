"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import {
  LayoutDashboard,
  Activity,
  Bot,
  BookOpen,
  Network,
  ChevronRight,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const EXPANSION_FEATURES = [
  {
    key: "india",
    href: "/india",
    label: "India Dashboard",
    icon: LayoutDashboard,
    desc: "Nationwide states, districts & data sources",
  },
  {
    key: "outbreak",
    href: "/outbreak",
    label: "Disease Radar",
    icon: Activity,
    desc: "Heatmaps, thresholds & alert escalation",
  },
  {
    key: "ai-doctor",
    href: "/ai-doctor",
    label: "AI Doctor",
    icon: Bot,
    desc: "Symptom triage & clinical guidance",
  },
  {
    key: "schemes",
    href: "/schemes",
    label: "Health Schemes",
    icon: BookOpen,
    desc: "One-stop scheme awareness & eligibility",
  },
  {
    key: "sync",
    href: "/sync",
    label: "Platform Sync",
    icon: Network,
    desc: "Connecting India's 5 health platforms",
  },
] as const;

type FeatureKey = (typeof EXPANSION_FEATURES)[number]["key"];

interface ExpansionLayoutProps {
  children: React.ReactNode;
  feature?: FeatureKey;
  breadcrumb?: { label: string; href?: string }[];
}

export function ExpansionLayout({
  children,
  feature,
  breadcrumb,
}: ExpansionLayoutProps) {
  const pathname = usePathname();
  const activeKey =
    feature ??
    EXPANSION_FEATURES.find((f) => pathname === f.href)?.key ??
    "india";

  return (
    <div className="min-h-[100svh] clinical-aura text-[var(--ink)] overflow-x-clip">
      <SiteHeader active="home" />

      {/* Mobile feature pill bar */}
      <div className="lg:hidden mx-auto">
        <div className="max-w-[1360px] px-6 sm:px-10 lg:px-12 pt-4 pb-2">
          <div
            className="flex flex-wrap gap-2 overflow-x-auto pb-2 no-scrollbar"
          >
            {EXPANSION_FEATURES.map((f) => {
              const Icon = f.icon;
              const isActive = activeKey === f.key;
              return (
                <Link
                  key={f.key}
                  href={f.href}
                  className={`shrink-0 cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[var(--ink)] text-white shadow-sm"
                      : "bg-white/70 border border-[var(--hairline)] text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-tint)]"
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" aria-hidden="true" />
                  {f.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-12 py-10 lg:py-16">
        {/* Breadcrumb */}
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="flex flex-wrap gap-1 text-[0.75rem] text-[var(--muted)] mb-8 lg:mb-10">
            <span className="text-[var(--accent)] font-semibold">You are here:</span>
            {breadcrumb.map((crumb, i) => {
              const isLast = i === breadcrumb.length - 1;
              return (
                <Fragment key={crumb.label}>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {isLast ? (
                    <span className="font-semibold text-[var(--ink)]">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href!}
                      className="hover:text-[var(--accent)] underline underline-offset-2"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </Fragment>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Desktop feature rail */}
          <aside
            className={`lg:col-span-2 hidden lg:block ${
              activeKey ? "mt-1" : ""
            }`}
          >
            <div className="space-y-1">
              {EXPANSION_FEATURES.map((f) => {
                const Icon = f.icon;
                const isActive = activeKey === f.key;
                return (
                  <Link
                    key={f.key}
                    href={f.href}
                    className={`group flex items-center gap-3.5 rounded-2xl px-4 py-3 transition-all cursor-pointer ${
                      isActive
                        ? "bg-[var(--ink)] text-white shadow-sm"
                        : "bg-white/60 border border-transparent text-[var(--muted)] hover:bg-[var(--surface-tint)] hover:text-[var(--ink)] hover:border-[var(--hairline)]"
                    }`}
                  >
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-teal-100 text-teal-700"
                        : "bg-white border border-[var(--hairline)] text-[var(--muted)] group-hover:text-[var(--accent)]"
                    }`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm leading-tight">
                        {f.label}
                      </div>
                      <div className="text-[0.76rem] leading-tight opacity-85">
                        {f.desc}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </aside>

          <main className="lg:col-span-10 min-w-0">{children}</main>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
