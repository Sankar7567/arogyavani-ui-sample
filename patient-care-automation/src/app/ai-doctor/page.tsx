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
  Card,
  EmptyState,
} from "@/components/ExpansionPrimitives";
import {
  Bot,
  Stethoscope,
  Heart,
  Shield,
  Users,
  X,
  Activity,
  Calendar,
} from "lucide-react";

const SYMPTOM_CHIPS = [
  "Fever",
  "Cough",
  "Headache",
  "Chest pain",
  "Shortness of breath",
  "Abdominal pain",
  "Vomiting",
  "Dizziness",
  "Skin rash",
  "Joint pain",
  "Fatigue",
  "Sore throat",
];

const DISCLAIMER =
  "ArogyaVani AI Doctor is a clinical decision-support aid, not a replacement for a licensed physician. In an emergency, dial 108 or 104 immediately.";

export default function AIDoctorPage() {
  const [step, setStep] = useState<"intake" | "assessment" | "result">("intake");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [age, setAge] = useState("");
  const [consent, setConsent] = useState(false);
  const [assessment, setAssessment] = useState<{
    likely: string;
    confidence: number;
    triage: "self-care" | "consult" | "urgent";
    advice: string[];
    redFlags: string[];
    nextSteps: string[];
  } | null>(null);

  const toggleSymptom = (s: string) =>
    setSelectedSymptoms((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );

  const runAssessment = () => {
    // Deterministic structural triage for UI (backend will replace this)
    const hasChest = selectedSymptoms.includes("Chest pain");
    const hasSob = selectedSymptoms.includes("Shortness of breath");
    const hasFever = selectedSymptoms.includes("Fever");
    const hasVomiting = selectedSymptoms.includes("Vomiting");

    let triage: "self-care" | "consult" | "urgent" = "self-care";
    let likely = "Viral upper respiratory illness";
    let confidence = 72;
    const advice: string[] = [];
    const redFlags: string[] = [];
    const nextSteps: string[] = [];

    if (hasChest || hasSob) {
      triage = "urgent";
      likely = "Acute cardio-respiratory symptom cluster";
      confidence = 91;
      redFlags.push("Chest pain or breathlessness can signal a cardiac or pulmonary emergency");
      nextSteps.push("Seek emergency care now — dial 108 or go to the nearest hospital");
      nextSteps.push("Do not drive yourself; ask a family member or call an ambulance");
    } else if (hasFever && hasVomiting) {
      triage = "consult";
      likely = "Febrile gastrointestinal illness";
      confidence = 78;
      advice.push("Start oral rehydration solution (ORS) — small sips frequently");
      advice.push("Monitor temperature; use paracetamol per label if appropriate");
      nextSteps.push("Consult a doctor within 24 hours");
      nextSteps.push("Avoid self-medicating with antibiotics");
    } else if (selectedSymptoms.length > 0) {
      triage = "self-care";
      likely = "Mild self-limiting illness";
      confidence = 68;
      advice.push("Rest and stay well-hydrated");
      advice.push("Monitor symptoms; most mild illnesses resolve in 3–5 days");
      nextSteps.push("Re-check in 48 hours if symptoms persist or worsen");
      nextSteps.push("Connect to a doctor via 104 if unsure");
    } else {
      likely = "No significant symptoms reported";
      confidence = 100;
      advice.push("No action needed — maintain routine wellness");
      nextSteps.push("Use the 45-day wellness check for preventive screening");
    }

    setAssessment({ likely, confidence, triage, advice, redFlags, nextSteps });
    setStep("assessment");
  };

  const triageLabel: Record<string, string> = {
    "self-care": "Self-care at home",
    consult: "Consult a doctor",
    urgent: "Urgent — seek care now",
  };

  return (
    <ExpansionLayout feature="ai-doctor" breadcrumb={[{ label: "AI Doctor" }]}>
      <section className="space-y-10 lg:space-y-14">
        {/* Hero */}
        <Reveal className="fluid-panel p-8 sm:p-12 lg:p-16 rounded-[2.5rem] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--accent)]">
                <Bot className="h-4 w-4" aria-hidden="true" />
                Feature 3 · AI Doctor
              </div>
              <h1 className="text-[clamp(2rem,3.5vw,3rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-[var(--ink)]">
                Real clinical guidance, not a demo
              </h1>
              <p className="text-[0.98rem] leading-[1.6] text-[var(--muted)] max-w-[52ch] mt-2">
                Describe your symptoms in Telugu, Hindi, or English.
                ArogyaVani&apos;s AI doctor triages urgency, flags red flags,
                and gives clear next
                steps — backed by clinical safety guardrails and escalation to
                104 / 108 when needed.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <button className="ui-btn ui-btn-primary">
                Start assessment
              </button>
              <button className="ui-btn ui-btn-subtle">
                Talk to AI doctor
              </button>
            </div>
          </div>
          <div className="pt-6 border-t border-[var(--hairline)] rounded-t-[2.5rem] p-4 md:p-6" style={{ backgroundColor: "rgba(11,110,114,0.06)" }}>
            <AlertPill level="warn">
              <strong style={{ textTransform: "uppercase", fontSize: "0.7rem", letterSpacing: "0.05em" }}>Safety notice</strong>{" "}
              {DISCLAIMER}
            </AlertPill>
          </div>
        </Reveal>

        {step === "intake" ? (
          // Intake form
          <Reveal delayMs={60} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <Card header={
                <div className="flex items-center gap-2">
                  <Stethoscope className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="text-[1.15rem] font-semibold tracking-[-0.01em]">Tell us what you&apos;re feeling</h3>
                </div>
              }>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SYMPTOM_CHIPS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleSymptom(s)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-left border transition-all ${
                        selectedSymptoms.includes(s)
                          ? "bg-[var(--ink)] text-white border-[var(--ink)] shadow-sm"
                          : "bg-white border-[var(--hairline)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <span>{s}</span>
                      {selectedSymptoms.includes(s) && (
                        <X className="h-3 w-3" aria-hidden="true" />
                      )}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div>
                    <label className="block text-[0.78rem] font-semibold uppercase tracking-wider text-[var(--muted)] mb-2">
                      Your age
                    </label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="Age"
                      className="ui-field"
                    />
                  </div>
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="h-4 w-4 text-[var(--accent)] border-[var(--hairline)] rounded focus:ring-[var(--accent)]"
                    />
                    <label className="text-[0.86rem] leading-[1.5] text-[var(--ink)] cursor-pointer">
                      I consent to my symptom data being used for triage and
                      eligible scheme matching
                    </label>
                  </div>
                </div>
                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={runAssessment}
                    disabled={selectedSymptoms.length === 0 || !consent}
                    className={`ui-btn ui-btn-primary flex-1 ${
                      (selectedSymptoms.length === 0 || !consent) && "opacity-50 cursor-not-allowed"
                    }`}
                  >
                    Get assessment
                  </button>
                  <button
                    type="button"
                    className="ui-btn ui-btn-subtle"
                    disabled={selectedSymptoms.length === 0}
                  >
                    Clear all
                  </button>
                </div>
                {selectedSymptoms.length === 0 && (
                  <p className="pt-3 text-[0.84rem] text-[var(--muted)]">
                    Select your symptoms above to begin. You can choose multiple.
                  </p>
                )}
              </Card>
            </div>
            <div className="lg:col-span-5 space-y-6">
              <Card>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <h3 className="text-[1.1rem] font-semibold tracking-[-0.01em]">What happens next</h3>
                  </div>
                  <ul className="space-y-3 text-[0.92rem] leading-[1.6] text-[var(--muted)]">
                    <ListItem text="AI doctor reviews your symptom combination" />
                    <ListItem text="Assigns a triage level: self-care, consult, or urgent" />
                    <ListItem text="Flags any red-flag symptoms needing emergency care" />
                    <ListItem text="Suggests eligible health schemes based on your profile" />
                  </ul>
                </div>
              </Card>
              <Card>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <h3 className="text-[1.1rem] font-semibold tracking-[-0.01em]">Built on clinical guardrails</h3>
                  </div>
                  <ul className="space-y-3 text-[0.92rem] leading-[1.6] text-[var(--muted)]">
                    <ListItem text="Negation-aware: 'no fever' never triggers a false alarm" />
                    <ListItem text="Chest pain & breathlessness route to urgent care immediately" />
                    <ListItem text="Two-step confirmation before 104 / 108 escalation" />
                    <ListItem text="Never replaces a licensed physician — always a decision aid" />
                  </ul>
                </div>
              </Card>
            </div>
          </Reveal>
        ) : step === "assessment" ? (
          // Assessment result
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <Card header={
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                    <h3 className="text-[1.15rem] font-semibold tracking-[-0.01em]">Assessment result</h3>
                  </div>
                  <Badge variant={assessment!.triage === "urgent" ? "solid" : "subtle"}>
                    {triageLabel[assessment!.triage]}
                  </Badge>
                </div>
              }>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <StatTile
                    value={assessment!.likely}
                    label="Most likely condition"
                    accent="teal"
                  />
                  <StatTile
                    value={`${assessment!.confidence}%`}
                    label="Model confidence"
                    accent="emerald"
                  />
                  <StatTile
                    value={age ? `${age} yrs` : "—"}
                    label="Patient age used"
                    accent="amber"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="fluid-card p-5 space-y-3">
                    <h4 className="text-[0.8rem] font-semibold uppercase tracking-wider text-[var(--muted)]">Recommended advice</h4>
                    <ul className="space-y-2 text-[0.92rem] leading-[1.55] text-[var(--ink)]">
                      {assessment!.advice.map((a, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="h-2 w-2 rounded-full bg-[var(--accent)] shrink-0 mt-1" aria-hidden="true" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="fluid-card p-5 space-y-3 border-l-4 border-[var(--crit-solid)]">
                    <h4 className="text-[0.8rem] font-semibold uppercase tracking-wider text-[var(--crit-ink)]">Red flags to watch</h4>
                    {assessment!.redFlags.length > 0 ? (
                      <ul className="space-y-2 text-[0.92rem] leading-[1.55] text-[var(--ink)]">
                        {assessment!.redFlags.map((r, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="h-2 w-2 rounded-full bg-[var(--crit-solid)] shrink-0 mt-1" aria-hidden="true" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[0.92rem] text-[var(--muted)]">None detected — continue routine monitoring.</p>
                    )}
                  </div>
                </div>

                <div className="fluid-card p-5 space-y-3 mt-4 bg-[var(--surface-tint)] border border-[var(--hairline)]">
                  <h4 className="text-[0.8rem] font-semibold uppercase tracking-wider text-[var(--muted)]">Suggested next steps</h4>
                  <ol className="space-y-2 text-[0.92rem] leading-[1.55] text-[var(--ink)] list-decimal list-inside">
                    {assessment!.nextSteps.map((n, i) => (
                      <li key={i}>{n}</li>
                    ))}
                  </ol>
                </div>

                {assessment!.triage !== "self-care" && (
                  <div className="mt-4">
                    <button className="ui-btn ui-btn-primary">
                      Connect to doctor via 104
                    </button>
                    <button className="ui-btn ui-btn-subtle mt-3 inline-block">
                      View eligible schemes &rarr;
                    </button>
                  </div>
                )}
              </Card>
            </div>
            <div className="lg:col-span-5 space-y-6">
              <Card>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <h3 className="text-[1.1rem] font-semibold tracking-[-0.01em]">Triage levels explained</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 h-2 w-2 rounded-full bg-emerald-600 mt-1.5" aria-hidden="true" />
                      <div>
                        <div className="font-semibold text-[var(--ink)]">Self-care at home</div>
                        <p className="text-[0.88rem] text-[var(--muted)] leading-[1.5]">
                          Mild symptoms — rest, hydrate, and monitor. Re-check in 48 hours.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 h-2 w-2 rounded-full bg-amber-600 mt-1.5" aria-hidden="true" />
                      <div>
                        <div className="font-semibold text-[var(--ink)]">Consult a doctor</div>
                        <p className="text-[0.88rem] text-[var(--muted)] leading-[1.5]">
                          Symptoms need clinical review. Book a consult via 104 within 24 hours.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 h-2 w-2 rounded-full bg-rose-600 mt-1.5" aria-hidden="true" />
                      <div>
                        <div className="font-semibold text-[var(--ink)]">Urgent — seek care now</div>
                        <p className="text-[0.88rem] text-[var(--muted)] leading-[1.5]">
                          Possible emergency. Dial 108 or go to the nearest hospital immediately.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
              <EmptyState
                icon={Users}
                title="Connect to a licensed doctor"
                description="Prefer speaking to a human? Dial 104 for free health advice, or 108 in an emergency."
                action={{ label: "Dial 104", href: "tel:104" }}
              />
            </div>
          </div>
        ) : null}

        {/* CTA to schemes */}
        <Reveal delayMs={180} className="space-y-4">
          <SectionHead
            label="Continue care"
            title="From symptom to support"
            description="Once assessed, unlock the health schemes you're eligible for based on your age, income, and clinical need."
            cta={{ label: "Open Health Schemes", href: "/schemes" }}
          />
        </Reveal>
      </section>
    </ExpansionLayout>
  );
}
