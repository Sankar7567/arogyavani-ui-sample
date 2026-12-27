"use client";

import { useState } from "react";
import { ExpansionLayout } from "@/components/ExpansionLayout";
import { Reveal } from "@/components/Reveal";
import {
  SectionHead,
  StatTile,
  Badge,
  ListItem,
  AlertPill,
  HeatmapCell,
  Card,
} from "@/components/ExpansionPrimitives";
import {
  MapPin,
  Activity,
  TrendingUp,
  Bell,
  Shield,
  Clock,
  ChevronRight,
} from "lucide-react";

// District heatmap data (mock structural data for UI only)
const DISTRICTS = [
  { name: "Visakhapatnam", state: "Andhra Pradesh", intensity: 78, cases: "1,240", trend: "up", risk: "high" },
  { name: "Vijayawada", state: "Andhra Pradesh", intensity: 42, cases: "610", trend: "flat", risk: "moderate" },
  { name: "Hyderabad", state: "Telangana", intensity: 61, cases: "2,030", trend: "up", risk: "high" },
  { name: "Bengaluru", state: "Karnataka", intensity: 34, cases: "1,420", trend: "down", risk: "low" },
  { name: "Chennai", state: "Tamil Nadu", intensity: 52, cases: "1,890", trend: "flat", risk: "moderate" },
  { name: "Mumbai", state: "Maharashtra", intensity: 71, cases: "3,410", trend: "up", risk: "high" },
  { name: "Pune", state: "Maharashtra", intensity: 48, cases: "1,080", trend: "flat", risk: "moderate" },
  { name: "Lucknow", state: "Uttar Pradesh", intensity: 83, cases: "4,910", trend: "up", risk: "critical" },
  { name: "Kanpur", state: "Uttar Pradesh", intensity: 69, cases: "2,750", trend: "up", risk: "high" },
  { name: "Bhopal", state: "Madhya Pradesh", intensity: 29, cases: "710", trend: "down", risk: "low" },
  { name: "Jaipur", state: "Rajasthan", intensity: 55, cases: "1,330", trend: "flat", risk: "moderate" },
  { name: "Ahmedabad", state: "Gujarat", intensity: 38, cases: "980", trend: "down", risk: "low" },
];

const RISK_THRESHOLDS = [
  { label: "Normal", range: "0–24 reports", color: "#115e38", bg: "#e5f5ec" },
  { label: "Watch", range: "25–49 reports", color: "#8a3d0a", bg: "#fef3e4" },
  { label: "Alert", range: "50–74 reports", color: "#8f1d2c", bg: "#fce8ec" },
  { label: "Critical", range: "75+ reports", color: "#7f1d1d", bg: "#fdecea" },
];

const DISEASE_FILTERS = [
  "All syndromes",
  "Influenza-like illness",
  "COVID-19",
  "Dengue",
  "TB",
  "Acute diarrheal disease",
];

export default function OutbreakPage() {
  const [selectedDisease, setSelectedDisease] = useState(DISEASE_FILTERS[0]);
  const [threshold, setThreshold] = useState(50);

  const criticalCount = DISTRICTS.filter((d) => d.intensity >= threshold).length;
  const highRiskCount = DISTRICTS.filter((d) => d.risk === "high" || d.risk === "critical").length;

  return (
    <ExpansionLayout feature="outbreak" breadcrumb={[{ label: "Disease Radar" }]}>
      <section className="space-y-10 lg:space-y-14">
        {/* Hero */}
        <Reveal className="fluid-panel p-8 sm:p-12 lg:p-16 rounded-[2.5rem] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--accent)]">
                <Activity className="h-4 w-4" aria-hidden="true" />
                Feature 2 · Bilateral Outbreak Radar
              </div>
              <h1 className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-[var(--ink)]">
                Symptom heatmaps that alert authorities before outbreaks spread
              </h1>
              <p className="text-[0.98rem] leading-[1.6] text-[var(--muted)] max-w-[52ch] mt-2">
                Localized symptom reports from ArogyaVani calls build a live
                district heatmap. When reports in an area cross the threshold,
                authorities and raid teams are auto-notified — one cough is
                normal; a hundred is not.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <button className="ui-btn ui-btn-primary">
                Declare alert zone
              </button>
              <button className="ui-btn ui-btn-subtle">
                Download CSV report
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[var(--hairline)]">
            {[
              { value: DISTRICTS.length.toString(), label: "Districts monitored", accent: "teal" },
              { value: criticalCount.toString(), label: "Above alert threshold", accent: "rose" },
              { value: highRiskCount.toString(), label: "High-risk zones", accent: "amber" },
              { value: `${threshold}+`, label: "Escalation threshold", accent: "emerald" },
            ].map((s) => (
              <StatTile key={s.label} value={s.value} label={s.label} accent={s.accent as "teal" | "emerald" | "amber" | "rose"} />
            ))}
          </div>
        </Reveal>

        {/* Controls: disease filter + threshold slider */}
        <Reveal delayMs={60} className="space-y-4">
          <Card header={
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--accent)]">Tune the radar</p>
                <h3 className="text-[1.15rem] font-semibold tracking-[-0.01em]">Filter syndrome & escalation threshold</h3>
              </div>
              <div className="flex items-center gap-4 text-[0.86rem] text-[var(--muted)] tabular-nums">
                <span>Threshold: <span className="text-[var(--ink)] font-semibold">{threshold}+</span> reports</span>
              </div>
            </div>
          }>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {DISEASE_FILTERS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDisease(d)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-left border transition-all ${
                    selectedDisease === d
                      ? "bg-[var(--ink)] text-white border-[var(--ink)] shadow-sm"
                      : "bg-white border-[var(--hairline)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                  }`}
                >
                  <span>{d}</span>
                  <ChevronRight className="h-3 w-3 opacity-50" aria-hidden="true" />
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full accent-[var(--accent)] h-1.5 bg-[var(--hairline)] rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div className="grid grid-cols-4 gap-4 mt-2">
              {RISK_THRESHOLDS.map((t) => (
                <div key={t.label} className="rounded-xl p-3 border border-[var(--hairline)] text-[0.78rem]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: t.color }} aria-hidden="true" />
                    <span className="font-semibold text-[var(--ink)]">{t.label}</span>
                  </div>
                  <p className="text-[0.72rem] text-[var(--muted)]">{t.range}</p>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>

        {/* Heatmap + district list side by side */}
        <Reveal delayMs={120} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Heatmap (left) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="fluid-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--accent)]">District heatmap</p>
                  <h3 className="text-[1.1rem] font-semibold tracking-[-0.01em]">Report intensity by district</h3>
                </div>
                <span className="text-[0.78rem] font-semibold text-[var(--muted)]">
                  {selectedDisease === DISEASE_FILTERS[0] ? "All syndromes" : selectedDisease}
                </span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
                {DISTRICTS.map((d) => {
                  const overThreshold = d.intensity >= threshold;
                  return (
                    <div key={d.name} className="flex flex-col items-center gap-2 group">
                      <HeatmapCell intensity={d.intensity} label={d.name} />
                      <span className={`text-[0.7rem] font-bold tabular-nums leading-none ${
                        overThreshold ? "text-rose-700" : "text-[var(--muted)]"
                      }`}>
                        {d.cases}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-2 mt-3 text-[0.72rem]">
                <ListItem icon={MapPin} text={`${criticalCount} district(s) above the ${threshold}+ escalation threshold`} />
                <ListItem icon={Clock} text="Heatmap refreshes every 60 seconds from live voice intake" />
              </div>
            </div>
          </div>

          {/* District detail table (right) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="fluid-card p-0 overflow-hidden">
              <div className="p-5 border-b border-[var(--hairline)] flex items-center justify-between bg-[var(--surface-tint)]">
                <div className="space-y-0.5">
                  <p className="text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--muted)]">Districts above threshold</p>
                  <h3 className="text-[1.05rem] font-semibold text-[var(--ink)]">{criticalCount} needing review</h3>
                </div>
                <Badge variant="solid">Escalation ready</Badge>
              </div>
              <table className="w-full text-left text-[0.9rem]">
                <tbody className="divide-y divide-[var(--hairline)]">
                  {DISTRICTS.filter((d) => d.intensity >= threshold).map((d) => (
                    <tr key={d.name} className="hover:bg-white/40 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-xl flex items-center justify-center text-[0.8rem] font-bold" style={{ backgroundColor: "rgba(11,110,114,0.10)", color: "var(--accent-strong)" }}>
                            {d.name[0]}
                          </div>
                          <div>
                            <div className="font-semibold text-[var(--ink)]">{d.name}</div>
                            <div className="text-[0.78rem] text-[var(--muted)]">{d.state}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 tabular-nums text-[var(--ink)] font-semibold">{d.cases}</td>
                      <td className="px-6 py-4 tabular-nums">
                        <span className={`h-2.5 w-2.5 rounded-full ${d.trend === "up" ? "bg-rose-500" : d.trend === "down" ? "bg-emerald-500" : "bg-amber-500"}`} aria-hidden="true" />
                        <span className="ml-1.5 text-[0.78rem] font-semibold" style={{ color: d.trend === "up" ? "var(--crit-ink)" : d.trend === "down" ? "var(--ok-ink)" : "var(--warn-ink)" }}>
                          {d.trend === "up" ? "Rising" : d.trend === "down" ? "Falling" : "Stable"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <AlertPill level={d.risk === "critical" ? "crit" : d.risk === "high" ? "warn" : "ok"}>
                          {d.risk.charAt(0).toUpperCase() + d.risk.slice(1)}
                        </AlertPill>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-[0.8rem] font-semibold text-[var(--accent)] hover:text-[var(--accent-strong)] underline underline-offset-2">
                          View detail {<ChevronRight className="h-3.5 w-3.5 ml-1" aria-hidden="true" />}
                        </button>
                      </td>
                    </tr>
                  ))}
                  {criticalCount === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-[var(--muted)]">
                        No districts currently above the escalation threshold.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* Escalation playbook */}
        <Reveal delayMs={180} className="space-y-4">
          <SectionHead
            label="Escalation Protocol"
            title="From heatmap spike to field response"
            description="When a district crosses the threshold, ArogyaVani notifies higher authorities and dispatches a verification raid team."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { step: "01", title: "Threshold crossed", detail: "District reports exceed the configured threshold (default 50+).", icon: TrendingUp },
              { step: "02", title: "Authority alert", detail: "State and district health officers receive an auto alert with the heatmap extract.", icon: Bell },
              { step: "03", title: "Raid team dispatched", detail: "A field verification team visits the area to confirm the cluster and rule out false signals.", icon: Shield },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.step} className="fluid-card p-6 flex flex-col gap-3">
                  <div className="h-10 w-10 rounded-2xl bg-[var(--surface-tint)] text-[var(--accent)] flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[0.72rem] font-bold text-[var(--muted)] tabular-nums">{s.step}</span>
                    <h4 className="text-[0.95rem] font-semibold text-[var(--ink)]">{s.title}</h4>
                  </div>
                  <p className="text-[0.92rem] leading-[1.55] text-[var(--muted)]">{s.detail}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>
    </ExpansionLayout>
  );
}
