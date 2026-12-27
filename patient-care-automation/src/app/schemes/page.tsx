"use client";

import { useState } from "react";
import Link from "next/link";
import { ExpansionLayout } from "@/components/ExpansionLayout";
import { Reveal } from "@/components/Reveal";
import {
  SectionHead,
  StatTile,
  Badge,
  Card,
  EmptyState,
} from "@/components/ExpansionPrimitives";
import {
  BookOpen,
  Shield,
  Wallet,
  Clock,
  MapPin,
  Phone,
  ArrowRight,
} from "lucide-react";

const INCOME_CATEGORIES = [
  { id: "BPL_RICE_CARD", label: "BPL / Rice Card", desc: "Below poverty line" },
  { id: "APL", label: "APL", desc: "Above poverty line" },
  { id: "GOVT_EMPLOYEE", label: "Government Employee", desc: "State/central staff" },
  { id: "JOURNALIST", label: "Accredited Journalist", desc: "Press card holder" },
];

const CLINICAL_NEEDS = [
  { id: "GENERAL_NCD", label: "General / NCD", desc: "Diabetes, hypertension, heart" },
  { id: "SURGERY_DISCHARGE", label: "Surgery / Discharge", desc: "Recent operation or hospital stay" },
  { id: "CANCER", label: "Cancer", desc: "Oral, breast, cervical, or other oncology" },
  { id: "TB", label: "TB", desc: "Tuberculosis treatment & nutrition" },
  { id: "CKD_DISABILITY", label: "CKD / Disability", desc: "Kidney, dialysis, paralysis, disability" },
  { id: "MATERNAL_CHILD", label: "Maternal & Child", desc: "Pregnancy, delivery, newborn" },
];

const ELIGIBLE_SCHEMES = [
  {
    id: "dr-ntr-vaidya-seva",
    name: "Dr. NTR Vaidya Seva",
    category: "Cashless secondary & tertiary care",
    benefit: "Up to ₹25 lakh/family/year cashless cover across 3,257 procedures.",
    helpline: "104",
    portal: "drntrvaidyaseva.ap.gov.in",
    matchReason: "Your Rice Card / BPL income category qualifies.",
    action: "Confirm empanelment at the hospital Vaidya Mitra desk before admission.",
    icon: Shield,
  },
  {
    id: "aarogya-aasara",
    name: "Aarogya Aasara Wage-Loss",
    category: "Post-operative DBT",
    benefit: "₹225/day (up to ₹5,000/month) recovery allowance for 15–90 days across 1,500+ surgeries.",
    helpline: "104",
    portal: "drntrvaidyaseva.ap.gov.in",
    matchReason: "Surgery discharge need + BPL/Rice Card makes you eligible.",
    action: "Ensure your Aadhaar-seeded bank account is checked at discharge.",
    icon: Wallet,
  },
  {
    id: "amrit-pmbjp",
    name: "AMRIT Pharmacies & Jan Aushadhi",
    category: "Out-of-pocket drug savings",
    benefit: "30%–50%+ discounts on 6,500+ oncology/cardiac drugs and 2,110 generics.",
    helpline: "104",
    portal: "drntrvaidyaseva.ap.gov.in",
    matchReason: "Your chronic/NCD need qualifies for subsidised medicines.",
    action: "Check free e-Aushadhi clinic supply first, then compare at a Jan Aushadhi store.",
    icon: MapPin,
  },
  {
    id: "ntr-bharosa",
    name: "NTR Bharosa Pension",
    category: "Monthly cash social security",
    benefit: "₹15,000/mo bedridden; ₹10,000/mo CKDu/dialysis; ₹6,000/mo disability; ₹4,000/mo ART.",
    helpline: "104",
    portal: "grama/ward sachivalayam",
    matchReason: "CKD/disability need with BPL income matches pension criteria.",
    action: "Apply at your Grama/Ward Sachivalayam with SADAREM verification.",
    icon: Clock,
  },
  {
    id: "tele-manas",
    name: "Tele-MANAS Mental Health",
    category: "24×7 counselling helpline",
    benefit: "Free multilingual phone counselling and specialist referrals via Vijayawada & Visakhapatnam cells.",
    helpline: "14416",
    portal: "telemanas.mohfw.gov.in",
    matchReason: "General/NCD and chronic-care needs include mental-health support.",
    action: "Dial 14416 or 1-800-891-4416 anytime for stress, depression, or insomnia.",
    icon: Phone,
  },
];

export default function SchemesPage() {
  const [income, setIncome] = useState<string | null>("BPL_RICE_CARD");
  const [need, setNeed] = useState<string | null>("GENERAL_NCD");
  const [age, setAge] = useState<number | null>(null);
  const [showMatched, setShowMatched] = useState(false);

  const matchedSchemes = showMatched ? ELIGIBLE_SCHEMES : [];

  return (
    <ExpansionLayout feature="schemes" breadcrumb={[{ label: "Health Schemes" }]}>
      <section className="space-y-10 lg:space-y-14">
        {/* Hero */}
        <Reveal className="fluid-panel p-8 sm:p-12 lg:p-16 rounded-[2.5rem] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--accent)]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Feature 4 · One-Stop Health Scheme Awareness
              </div>
              <h1 className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-[var(--ink)]">
                Every rupee of support, in one place
              </h1>
              <p className="text-[0.98rem] leading-[1.6] text-[var(--muted)] max-w-[52ch] mt-2">
                Most government health schemes go unclaimed because people
                don&#39;t know they exist. ArogyaVani matches your age, income,
                and medical record to the schemes you&#39;re actually eligible
                for —
                cashless cover, wage-loss support, pensions, and drug savings.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <button className="ui-btn ui-btn-primary">
                Check my eligibility
              </button>
              <button className="ui-btn ui-btn-subtle">
                Browse all schemes
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[var(--hairline)]">
            {[
              { value: "14+", label: "Schemes indexed", accent: "teal" },
              { value: "₹25L", label: "Max annual cashless cover", accent: "emerald" },
              { value: "3,257", label: "Cashless procedures", accent: "amber" },
              { value: "30–50%+", label: "Drug savings via AMRIT", accent: "rose" },
            ].map((s) => (
              <StatTile key={s.label} value={s.value} label={s.label} accent={s.accent as "teal" | "emerald" | "amber" | "rose"} />
            ))}
          </div>
        </Reveal>

        {/* Eligibility matcher */}
        <Reveal delayMs={60} className="space-y-4">
          <Card header={
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="text-[1.15rem] font-semibold tracking-[-0.01em]">Find schemes you qualify for</h3>
            </div>
          }>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--muted)] mb-2">
                  Income category
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {INCOME_CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setIncome(c.id)}
                      className={`rounded-xl p-3 border transition-all text-left ${
                        income === c.id
                          ? "bg-[var(--ink)] text-white border-[var(--ink)] shadow-sm"
                          : "bg-white border-[var(--hairline)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <div className="font-semibold text-sm">{c.label}</div>
                      <div className="text-[0.72rem] opacity-80">{c.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--muted)] mb-2">
                  Medical need
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CLINICAL_NEEDS.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => setNeed(n.id)}
                      className={`rounded-xl p-3 border transition-all text-left ${
                        need === n.id
                          ? "bg-[var(--ink)] text-white border-[var(--ink)] shadow-sm"
                          : "bg-white border-[var(--hairline)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <div className="font-semibold text-sm">{n.label}</div>
                      <div className="text-[0.72rem] opacity-80">{n.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col h-full justify-end">
                <label className="block text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--muted)] mb-2">
                  Age
                </label>
                <input
                  type="number"
                  value={age ?? ""}
                  onChange={(e) => setAge(e.target.value ? Number(e.target.value) : null)}
                  placeholder="Age"
                  className="ui-field"
                />
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setShowMatched(true)}
                className="ui-btn ui-btn-primary"
              >
                See my matched schemes
              </button>
              <button type="button" className="ui-btn ui-btn-subtle">
                Reset filters
              </button>
            </div>
          </Card>
        </Reveal>

        {/* Matched schemes results */}
        {showMatched && (
          <Reveal delayMs={120} className="space-y-4">
            <SectionHead
              label="Matched to you"
              title={`Schemes for ${income ? INCOME_CATEGORIES.find((c) => c.id === income)!.label : "your profile"}`}
              description={`Based on ${need ? CLINICAL_NEEDS.find((n) => n.id === need)!.label : "your need"} and ${age ? age + " years" : "your age"}.`}
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {matchedSchemes.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.id} className="fluid-card fluid-card-hover p-6 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="h-11 w-11 rounded-2xl bg-[var(--surface-tint)] text-[var(--accent)] flex items-center justify-center">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <Badge variant="subtle">Eligible</Badge>
                      </div>
                      <h3 className="text-[1.15rem] font-semibold tracking-[-0.01em]">{s.name}</h3>
                      <p className="text-[0.82rem] font-semibold text-[var(--accent-strong)] uppercase tracking-wider">
                        {s.category}
                      </p>
                      <p className="text-[0.92rem] leading-[1.55] text-[var(--muted)]">
                        {s.benefit}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[var(--hairline)] space-y-3">
                      <div className="flex items-center gap-2 text-[0.86rem] text-[var(--ink)]">
                        <Phone className="h-4 w-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                        <span>Helpline {s.helpline}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[0.82rem] text-[var(--muted)]">
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{s.portal}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-[var(--surface-tint)] border border-[var(--hairline)] text-[0.88rem] leading-[1.5]">
                        <span className="text-[0.72rem] font-semibold uppercase tracking-wider text-[var(--accent)] block mb-1">
                          Why you match
                        </span>
                        {s.matchReason}
                      </div>
                      <div className="p-3 rounded-xl bg-[var(--ok-bg)] border border-[var(--hairline)] text-[0.88rem] leading-[1.5] text-[var(--ok-ink)]">
                        <span className="text-[0.72rem] font-semibold uppercase tracking-wider block mb-1">
                          What to do
                        </span>
                        {s.action}
                      </div>
                      <Link
                        href={`tel:${s.helpline}`}
                        className="ui-btn ui-btn-subtle w-full text-center"
                      >
                        Call {s.helpline}
                        <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );
              })}
              {matchedSchemes.length === 0 && (
                <EmptyState
                  icon={Shield}
                  title="No schemes matched yet"
                  description="Adjust your income category, medical need, or age above to see eligible schemes."
                  action={{ label: "Browse all schemes", href: "#" }}
                />
              )}
            </div>
          </Reveal>
        )}

        {/* Full scheme library */}
        <Reveal delayMs={180} className="space-y-4">
          <SectionHead
            label="Scheme Library"
            title="All government health schemes"
            description="Browse the complete catalogue of central and Andhra Pradesh health schemes with helplines and how to apply."
          />
          <div className="fluid-card p-0 overflow-hidden">
            <table className="w-full text-left text-[0.9rem]">
              <thead>
                <tr className="bg-[var(--surface-tint)] text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  <th className="px-6 py-4 font-semibold text-[var(--ink)]">Scheme</th>
                  <th className="px-6 py-4">What it covers</th>
                  <th className="px-6 py-4">Helpline</th>
                  <th className="px-6 py-4 text-right">Apply via</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--hairline)]">
                {[
                  {
                    name: "Ayushman Vay Vandana (70+)",
                    cover: "₹5 lakh/year cashless inpatient cover for seniors.",
                    helpline: "14555",
                    apply: "beneficiary.nha.gov.in",
                  },
                  {
                    name: "Universal Health Policy (APL)",
                    cover: "₹2.50 lakh/family/year for APL households.",
                    helpline: "104",
                    apply: "drntrvaidyaseva.ap.gov.in",
                  },
                  {
                    name: "Employees Health Scheme (EHS)",
                    cover: "₹2 lakh/illness episode, chronic OP care, 30-day follow-up.",
                    helpline: "104",
                    apply: "Vaidya Mitra desk",
                  },
                  {
                    name: "NTEP & Nikshay Poshan Yojana",
                    cover: "Free TB therapy + ₹1,000/month nutrition DBT.",
                    helpline: "1800-11-6666",
                    apply: "nikshay.in",
                  },
                  {
                    name: "102 Thalli Bidda Express",
                    cover: "Free mother & newborn drop-back after delivery.",
                    helpline: "102",
                    apply: "Government maternity ward",
                  },
                  {
                    name: "Chief Minister's Relief Fund",
                    cover: "Same-day emergency aid & bill reimbursement.",
                    helpline: "104",
                    apply: "apcmrf.ap.gov.in",
                  },
                ].map((s) => (
                  <tr key={s.name} className="hover:bg-white/40 transition-colors group">
                    <td className="px-6 py-4 font-semibold text-[var(--ink)]">{s.name}</td>
                    <td className="px-6 py-4 text-[var(--muted)]">{s.cover}</td>
                    <td className="px-6 py-4 tabular-nums font-semibold">{s.helpline}</td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`https://${s.apply}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[0.8rem] font-semibold text-[var(--accent)] hover:text-[var(--accent-strong)] underline underline-offset-2"
                      >
                        {s.apply}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>
    </ExpansionLayout>
  );
}
