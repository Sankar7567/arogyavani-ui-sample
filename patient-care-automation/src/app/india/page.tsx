"use client";

import { ExpansionLayout } from "@/components/ExpansionLayout";
import { Reveal } from "@/components/Reveal";
import { SectionHead, StatTile, Badge } from "@/components/ExpansionPrimitives";
import {
  Globe,
  Users,
  Shield,
  Activity,
  Home,
} from "lucide-react";

const STATE_CARDS = [
  {
    name: "Andhra Pradesh",
    patients: "18.4L",
    activeAlerts: "12",
    coverage: "98%",
    status: "live",
    color: "teal",
  },
  {
    name: "Telangana",
    patients: "14.1L",
    activeAlerts: "8",
    coverage: "94%",
    status: "live",
    color: "emerald",
  },
  {
    name: "Karnataka",
    patients: "22.6L",
    activeAlerts: "19",
    coverage: "91%",
    status: "live",
    color: "amber",
  },
  {
    name: "Tamil Nadu",
    patients: "26.3L",
    activeAlerts: "24",
    coverage: "96%",
    status: "live",
    color: "rose",
  },
  {
    name: "Maharashtra",
    patients: "39.8L",
    activeAlerts: "41",
    coverage: "89%",
    status: "onboarding",
    color: "amber",
  },
  {
    name: "Uttar Pradesh",
    patients: "78.2L",
    activeAlerts: "67",
    coverage: "76%",
    status: "onboarding",
    color: "amber",
  },
];

const DATA_SOURCES = [
  {
    name: "WHO Global Health Observatory",
    role: "International disease benchmarks & outbreak thresholds",
    icon: Globe,
  },
  {
    name: "MoHFW / NIC Health Data",
    role: "National health facility registry & programme reporting",
    icon: Shield,
  },
  {
    name: "ABHA EHR Backbone",
    role: "Longitudinal citizen health records across states",
    icon: Activity,
  },
  {
    name: "State PHC / UPHC Network",
    role: "District-level clinic & health centre reporting",
    icon: Home,
  },
  {
    name: "ArogyaVani Voice Intake",
    role: "Trilingual keypad & AI symptom reports from citizens",
    icon: Users,
  },
];

export default function IndiaPage() {
  return (
    <ExpansionLayout feature="india" breadcrumb={[{ label: "India Dashboard" }]}>
      <section className="space-y-10 lg:space-y-14">
        {/* Hero band */}
        <Reveal className="fluid-panel p-8 sm:p-12 lg:p-16 rounded-[2.5rem] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--accent)]">
                <Globe className="h-4 w-4" aria-hidden="true" />
                Feature 1 · Expanding to Entire India
              </div>
              <h1 className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-[var(--ink)]">
                One national health grid — every state, every district
              </h1>
              <p className="text-[0.98rem] leading-[1.6] text-[var(--muted)] max-w-[52ch] mt-2">
                ArogyaVani scales beyond Andhra Pradesh to all of India — ingesting
                WHO benchmarks, MoHFW data, ABHA records, and state PHC networks
                into a single robust operations view.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <button className="ui-btn ui-btn-primary">
                View country map
              </button>
              <button className="ui-btn ui-btn-subtle">
                Export district report
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[var(--hairline)]">
            {[
              { value: "28+", label: "States & UTs covered", accent: "teal" },
              { value: "700+", label: "Districts reporting", accent: "emerald" },
              { value: "22.1Cr", label: "Citizens reachable", accent: "amber" },
              { value: "5", label: "Real-time data sources", accent: "rose" },
            ].map((s) => (
              <StatTile key={s.label} value={s.value} label={s.label} accent={s.accent as "teal" | "emerald" | "amber" | "rose"} />
            ))}
          </div>
        </Reveal>

        {/* State coverage table */}
        <Reveal delayMs={60} className="space-y-4">
          <SectionHead
            label="State Coverage"
            title="Where ArogyaVani is live"
            description="Patient reach, active alerts, and PHC coverage per state."
            cta={{ label: "Manage state onboarding", href: "#" }}
          />
          <div className="fluid-card p-0 overflow-hidden">
            <table className="w-full text-left text-[0.9rem] border-b border-[var(--hairline)]">
              <thead>
                <tr className="bg-[var(--surface-tint)] text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  <th className="px-6 py-4 font-semibold text-[var(--ink)]">State</th>
                  <th className="px-6 py-4 tabular-nums">Patients Reached</th>
                  <th className="px-6 py-4 tabular-nums">Active Alerts</th>
                  <th className="px-6 py-4 tabular-nums">PHC Coverage</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hairline)]">
                {STATE_CARDS.map((s) => (
                  <tr key={s.name} className="hover:bg-white/40 transition-colors group">
                    <td className="px-6 py-4 font-semibold">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full flex items-center justify-center text-[0.72rem] font-bold" style={{ backgroundColor: "rgba(11,110,114,0.10)", color: "var(--accent-strong)" }}>
                          {s.name[0]}
                        </div>
                        <span>{s.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 tabular-nums">{s.patients}</td>
                    <td className="px-6 py-4 tabular-nums">
                      <Badge variant="subtle">{s.activeAlerts}</Badge>
                    </td>
                    <td className="px-6 py-4 tabular-nums">{s.coverage}</td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={s.status === "live" ? "solid" : "subtle"}
                      >
                        {s.status === "live" ? "Live" : "Onboarding"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Data sources grid */}
        <Reveal delayMs={120} className="space-y-4">
          <SectionHead
            label="Data Sources"
            title="Feeding the national grid"
            description="WHO and national sources keep the dashboard robust and current."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {DATA_SOURCES.map((ds) => {
              const Icon = ds.icon;
              return (
                <div
                  key={ds.name}
                  className="fluid-card p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-2xl bg-[var(--surface-tint)] text-[var(--accent)] flex items-center justify-center">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-[0.8rem] font-semibold text-[var(--muted)] uppercase tracking-wider">
                      Source
                    </span>
                  </div>
                  <h3 className="text-[1.1rem] font-semibold tracking-[-0.01em]">{ds.name}</h3>
                  <p className="text-[0.92rem] leading-[1.55] text-[var(--muted)]">{ds.role}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>
    </ExpansionLayout>
  );
}
