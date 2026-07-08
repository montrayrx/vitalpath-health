"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { T, QUIZ_STEPS } from "@/lib/content";
import { Eyebrow, H2, Sub, Section, Card, Chip, Btn, LinkBtn } from "@/components/ui";

export const ConsentSection = ({ checks, setChecks }) => {
  const items = [
    "I consent to a telehealth evaluation by an independent licensed provider.",
    "I understand prescription treatments are available only if a licensed provider determines they are medically appropriate.",
    "I understand compounded medications are not FDA-approved and may not be appropriate for every patient.",
    "I understand this platform does not replace emergency care or primary care.",
    "I understand I may choose whether to proceed with any prescribed therapy.",
  ];
  return (
    <div style={{ display: "grid", gap: 12 }}>
      {items.map((t, i) => (
        <label key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 14, lineHeight: 1.55, color: T.ink, cursor: "pointer" }}>
          <input type="checkbox" checked={!!checks[i]} onChange={() => setChecks({ ...checks, [i]: !checks[i] })} style={{ marginTop: 3, width: 16, height: 16, accentColor: T.teal }} />
          {t}
        </label>
      ))}
    </div>
  );
};

export default function Quiz() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checks, setChecks] = useState({});
  const [done, setDone] = useState(false);
  const q = QUIZ_STEPS[step];
  const set = (v) => setAnswers({ ...answers, [q.key]: v });
  const val = answers[q?.key];
  const multi = Array.isArray(val) ? val : [];
  const allConsent = Object.values(checks).filter(Boolean).length === 5;
  const canNext = q?.type === "consent" ? allConsent : q?.type === "multi" ? multi.length > 0 : q?.type === "hw" ? true : !!val && val !== "Select your state";

  if (done) return (
    <Section style={{ maxWidth: 720 }}>
      <Card style={{ textAlign: "center", padding: "44px 28px" }}>
        <Chip tone="teal">Eligibility check complete</Chip>
        <H2 style={{ marginTop: 14 }}>Next: create your account & finish your medical intake</H2>
        <Sub style={{ margin: "14px auto 0" }}>In the live product, you&apos;d create a secure account here, complete your full medical history, and upload any labs. This preview uses placeholder screens only.</Sub>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
          <LinkBtn href="/intake" kind="accent">Continue to intake (mockup)</LinkBtn>
          <LinkBtn href="/schedule" kind="ghost">Skip to scheduling (mockup)</LinkBtn>
        </div>
        <div className="vp-mono" style={{ fontSize: 10.5, color: T.slate, marginTop: 20, textTransform: "uppercase" }}>Account creation · placeholder integration</div>
      </Card>
    </Section>
  );

  return (
    <Section style={{ maxWidth: 720 }}>
      <Eyebrow>Eligibility check · Step {step + 1} of {QUIZ_STEPS.length}</Eyebrow>
      <div style={{ height: 6, background: T.border, borderRadius: 99, marginBottom: 26 }}>
        <div style={{ height: 6, width: `${((step + 1) / QUIZ_STEPS.length) * 100}%`, background: T.teal, borderRadius: 99, transition: "width .2s" }} />
      </div>
      <Card style={{ padding: 28 }}>
        <div className="vp-display" style={{ fontSize: 26, color: T.navy }}>{q.label}</div>
        {q.help && <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8, lineHeight: 1.55 }}>{q.help}</div>}
        <div style={{ marginTop: 20 }}>
          {q.type === "select" && (
            <select value={val || q.options[0]} onChange={(e) => set(e.target.value)} style={{ width: "100%", padding: "12px 14px", borderRadius: 12, border: `1px solid ${T.border}`, fontSize: 15, fontFamily: "inherit", background: "#fff" }}>
              {q.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          )}
          {q.type === "radio" && (
            <div style={{ display: "grid", gap: 10 }}>
              {q.options.map((o) => (
                <label key={o} style={{ display: "flex", gap: 12, alignItems: "center", border: `1px solid ${val === o ? T.teal : T.border}`, background: val === o ? T.tealTint : "#fff", borderRadius: 12, padding: "12px 14px", cursor: "pointer", fontSize: 15 }}>
                  <input type="radio" checked={val === o} onChange={() => set(o)} style={{ accentColor: T.teal }} /> {o}
                </label>
              ))}
            </div>
          )}
          {q.type === "multi" && (
            <div style={{ display: "grid", gap: 10 }}>
              {q.options.map((o) => {
                const on = multi.includes(o);
                return (
                  <label key={o} style={{ display: "flex", gap: 12, alignItems: "center", border: `1px solid ${on ? T.teal : T.border}`, background: on ? T.tealTint : "#fff", borderRadius: 12, padding: "12px 14px", cursor: "pointer", fontSize: 15 }}>
                    <input type="checkbox" checked={on} onChange={() => set(on ? multi.filter((x) => x !== o) : o === "None of the above" ? [o] : [...multi.filter((x) => x !== "None of the above"), o])} style={{ accentColor: T.teal }} /> {o}
                  </label>
                );
              })}
            </div>
          )}
          {q.type === "text" && (
            <input value={val || ""} onChange={(e) => set(e.target.value)} placeholder={q.placeholder} style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: 12, border: `1px solid ${T.border}`, fontSize: 15, fontFamily: "inherit" }} />
          )}
          {q.type === "hw" && (
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <input placeholder={`Height (e.g., 5'10")`} style={{ flex: 1, minWidth: 140, padding: "12px 14px", borderRadius: 12, border: `1px solid ${T.border}`, fontSize: 15, fontFamily: "inherit" }} />
              <input placeholder="Weight (lb)" style={{ flex: 1, minWidth: 140, padding: "12px 14px", borderRadius: 12, border: `1px solid ${T.border}`, fontSize: 15, fontFamily: "inherit" }} />
            </div>
          )}
          {q.type === "consent" && <ConsentSection checks={checks} setChecks={setChecks} />}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 26 }}>
          <Btn kind="ghost" small onClick={() => (step === 0 ? router.push("/") : setStep(step - 1))}>Back</Btn>
          <Btn kind="accent" small disabled={!canNext} onClick={() => (step === QUIZ_STEPS.length - 1 ? setDone(true) : setStep(step + 1))}>
            {step === QUIZ_STEPS.length - 1 ? "Finish eligibility check" : "Continue"}
          </Btn>
        </div>
      </Card>
      <div className="vp-mono" style={{ fontSize: 10.5, color: T.slate, marginTop: 16, textTransform: "uppercase", textAlign: "center" }}>
        Preview only — answers are not stored. Do not enter real health information.
      </div>
    </Section>
  );
}
