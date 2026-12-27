"use client";

import { ExpansionLayout } from "@/components/ExpansionLayout";
import { Reveal } from "@/components/Reveal";
import {
  SectionHead,
  StatTile,
  Badge,
  ListItem,
} from "@/components/ExpansionPrimitives";
import {
  Network,
  Share2,
  ArrowRight,
  Activity,
  Shield,
  Users,
  Phone,
  Database,
} from "lucide-react";

const PLATFORMS = [
  {
    name: "eSanjeevani (National Telemedicine)",
    agency: "Union MoHFW (C-DAC Mohali)",
    role: "Doctor-to-doctor and patient-to-doctor video telemedicine.",
    status: "Synced",
    statusLevel: "ok",
    icon: Activity,
    patients: "3.17 Cr+",
  },
  {
    name: "ABHA (Ayushman Bharat Health Account)",
    agency: "National Health Authority",
    role: "Longitudinal digital health records & ABHA linking.",
    status: "Synced",
    statusLevel: "ok",
    icon: Shield,
    patients: "5 Cr+",
  },
  {
    name: "Project Sanjeevani / CareX",
    agency: "AP Health Dept. with Tata DiNC",
    role: "Statewide EHR backbone, 41 free village tests, 1,800 PHCs.",
    status: "Synced",
    statusLevel: "ok",
    icon: Database,
    patients: "18.4L",
  },
  {
    name: "Dr. NTR Vaidya Seva",
    agency: "AP Health Trust",
    role: "Cashless secondary & tertiary hospital cover.",
    status: "Connected",
    statusLevel: "warn",
    icon: Shield,
    patients: "9.2L",
  },
  {
    name: "NIKSHAY / NTEP (TB Programme)",
    agency: "Central TB Division",
    role: "TB notification, therapy tracking & nutrition DBT.",
    status: "Connected",
    statusLevel: "warn",
    icon: Users,
    patients: "4.1L",
  },
];

const FLOWS = [
  {
    step: "01",
    title: "Patient calls ArogyaVani",
    detail:
      "Trilingual voice intake captures symptoms, medicines, and consent in Telugu, Hindi, or English.",
    icon: Phone,
  },
  {
    step: "02",
    title: "Data normalised to a common schema",
    detail:
      "Every intake is mapped to ABHA-compatible fields so any platform can read it without re-entry.",
    icon: Database,
  },
  {
    step: "03",
    title: "Pushed to the 5 platforms",
    detail:
      "Records flow to eSanjeevani, CareX, Vaidya Seva, NIKSHAY, and ABHA in parallel — no duplicate registration.",
    icon: Share2,
  },
  {
    step: "04",
    title: "Outcomes return to ArogyaVani",
    detail:
      "Referrals, scheme approvals, and test results come back to the operations desk for follow-up.",
    icon: ArrowRight,
  },
];

export default function SyncPage() {
  const syncedCount = PLATFORMS.filter((p) => p.status === "Synced").length;
  const connectedCount = PLATFORMS.filter((p) => p.status === "Connected").length;

  return (
    <ExpansionLayout feature="sync" breadcrumb={[{ label: "Platform Sync" }]}>
      <section className="space-y-10 lg:space-y-14">
        {/* Hero */}
        <Reveal className="fluid-panel p-8 sm:p-12 lg:p-16 rounded-[2.5rem] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--accent)]">
                <Network className="h-4 w-4" aria-hidden="true" />
                Feature 5 · Connecting India&apos;s 5 Health Platforms
              </div>
              <h1 className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-[var(--ink)]">
                One patient record, every platform — synced
              </h1>
              <p className="text-[0.98rem] leading-[1.6] text-[var(--muted)] max-w-[52ch] mt-2">
                ArogyaVani acts as the synchronisation layer for India&apos;s
                major health platforms. A citizen registers once through a
                voice call, and their record reaches eSanjeevani, ABHA, CareX,
                Vaidya Seva, and NIKSHAY — with outcomes flowing back to one
                operations desk.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <button className="ui-btn ui-btn-primary">
                View sync topology
              </button>
              <button className="ui-btn ui-btn-subtle">
                Check platform health
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[var(--hairline)]">
            {[
              { value: "5", label: "Platforms connected", accent: "teal" },
              { value: syncedCount.toString(), label: "Fully synced", accent: "emerald" },
              { value: connectedCount.toString(), label: "Bidirectionally linked", accent: "amber" },
              { value: "Zero", label: "Duplicate registrations", accent: "rose" },
            ].map((s) => (
              <StatTile key={s.label} value={s.value} label={s.label} accent={s.accent as "teal" | "emerald" | "amber" | "rose"} />
            ))}
          </div>
        </Reveal>

        {/* Platform roster */}
        <Reveal delayMs={60} className="space-y-4">
          <SectionHead
            label="Platform Network"
            title="The five platforms ArogyaVani connects"
            description="Each platform stays sovereign over its data — ArogyaVani is the neutral sync layer in the middle."
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {PLATFORMS.map((p) => {
              const Icon = p.icon;
              const levelMap: Record<string, { bg: string; ink: string }> = {
                ok: { bg: "--ok-bg", ink: "--ok-ink" },
                warn: { bg: "--warn-bg", ink: "--warn-ink" },
              };
              const lvl = levelMap[p.statusLevel];
              return (
                <div key={p.name} className="fluid-card fluid-card-hover p-6 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="h-11 w-11 rounded-2xl bg-[var(--surface-tint)] text-[var(--accent)] flex items-center justify-center">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <Badge
                        variant={p.status === "Synced" ? "solid" : "subtle"}
                      >
                        {p.status}
                      </Badge>
                    </div>
                    <h3 className="text-[1.1rem] font-semibold tracking-[-0.01em]">{p.name}</h3>
                    <p className="text-[0.8rem] font-semibold uppercase tracking-wider text-[var(--muted)]">
                      {p.agency}
                    </p>
                    <p className="text-[0.92rem] leading-[1.55] text-[var(--muted)]">
                      {p.role}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[var(--hairline)] space-y-2">
                    <div className="flex items-center justify-between text-[0.86rem]">
                      <span className="text-[var(--muted)]">Citizens reached</span>
                      <span className="font-semibold text-[var(--ink)] tabular-nums">{p.patients}</span>
                    </div>
                    <div
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.72rem] font-semibold ${lvl.bg} text-[var(${lvl.ink})] border border-[var(--hairline)]`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.statusLevel === "ok" ? "var(--ok-ink)" : "var(--warn-ink)" }} aria-hidden="true" />
                      Live sync
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Sync flow */}
        <Reveal delayMs={120} className="space-y-4">
          <SectionHead
            label="How sync works"
            title="One intake, five destinations, zero re-entry"
            description="The same voice intake is normalised once and fanned out to every connected platform."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {FLOWS.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.step} className="fluid-card p-6 flex flex-col gap-3 relative group">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 h-8 w-8 rounded-full bg-[var(--ink)] text-white flex items-center justify-center text-[0.75rem] font-bold shadow-sm">
                    {f.step}
                  </div>
                  <div className="h-10 w-10 rounded-2xl bg-[var(--surface-tint)] text-[var(--accent)] flex items-center justify-center shrink-0 mt-2">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="text-[0.95rem] font-semibold text-[var(--ink)]">{f.title}</h4>
                  <p className="text-[0.9rem] leading-[1.55] text-[var(--muted)]">{f.detail}</p>
                </div>
              );
            })}
          </div>
          {/* Connector line between cards */}
          <div className="-mt-8 flex items-center justify-center space-x-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex h-[14px] items-center">
                <div className="h-[2px] w-16 bg-[var(--hairline)] rounded-full" />
                <div className="h-2 w-2 rounded-full bg-[var(--accent)] mx-2" aria-hidden="true" />
              </div>
            ))}
          </div>
        </Reveal>

        {/* Benefits */}
        <Reveal delayMs={180} className="space-y-4">
          <SectionHead
            label="Why sync matters"
            title="No patient falls through the cracks"
            description="When ArogyaVani flags a high-risk symptom, every connected platform sees it — and every outcome comes back to the operations desk."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: "Single source of truth",
                detail: "One voice intake becomes one ABHA-linked record — no repeating your history at every clinic.",
              },
              {
                title: "Cross-platform alerts",
                detail: "A TB flag raised in NIKSHAY reaches CareX and Vaidya Seva so care is coordinated.",
              },
              {
                title: "Closed-loop follow-up",
                detail: "Scheme approvals, referrals, and test results return to ArogyaVani for the next voice check-in.",
              },
            ].map((b) => (
              <div key={b.title} className="fluid-card p-6 space-y-3">
                <ListItem text={b.title} />
                <p className="text-[0.92rem] leading-[1.55] text-[var(--muted)]">{b.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </ExpansionLayout>
  );
}
