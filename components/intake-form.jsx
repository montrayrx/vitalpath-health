"use client";
import { useState } from "react";
import { T } from "@/lib/content";
import { Eyebrow, H1, Sub, Section, Card, LinkBtn } from "@/components/ui";
import { ConsentSection } from "@/components/quiz";

const Field = ({ label, placeholder, as }) => (
  <label style={{ display: "grid", gap: 6, fontSize: 13.5, fontWeight: 600, color: T.navy }}>
    {label}
    {as === "textarea"
      ? <textarea rows={3} placeholder={placeholder} style={{ padding: "11px 13px", borderRadius: 12, border: `1px solid ${T.border}`, fontFamily: "inherit", fontSize: 14.5, resize: "vertical" }} />
      : <input placeholder={placeholder} style={{ padding: "11px 13px", borderRadius: 12, border: `1px solid ${T.border}`, fontFamily: "inherit", fontSize: 14.5 }} />}
  </label>
);

export default function IntakeForm() {
  const [checks, setChecks] = useState({});
  return (
    <Section style={{ maxWidth: 780 }}>
      <Eyebrow>Medical intake · mockup</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4vw,40px)" }}>Your medical history</H1>
      <Sub>Reviewed in full by your licensed provider before your visit. This preview does not store anything — use placeholder text only.</Sub>
      <div style={{ display: "grid", gap: 16, marginTop: 26 }}>
        <Card>
          <div className="vp-mono" style={{ fontSize: 11, color: T.teal, textTransform: "uppercase", marginBottom: 14 }}>01 · History & conditions</div>
          <div style={{ display: "grid", gap: 14 }}>
            <Field label="Current and past medical conditions" placeholder="Placeholder — e.g., hypothyroidism (2019), well controlled" as="textarea" />
            <Field label="Surgical history" placeholder="Placeholder" />
            <Field label="Family history relevant to your goal" placeholder="Placeholder" />
          </div>
        </Card>
        <Card>
          <div className="vp-mono" style={{ fontSize: 11, color: T.teal, textTransform: "uppercase", marginBottom: 14 }}>02 · Medications & allergies</div>
          <div style={{ display: "grid", gap: 14 }}>
            <Field label="All current medications and supplements" placeholder="Placeholder" as="textarea" />
            <Field label="Allergies and reactions" placeholder="Placeholder" />
          </div>
        </Card>
        <Card>
          <div className="vp-mono" style={{ fontSize: 11, color: T.teal, textTransform: "uppercase", marginBottom: 14 }}>03 · Goals & labs</div>
          <div style={{ display: "grid", gap: 14 }}>
            <Field label="What are you hoping to achieve?" placeholder="Placeholder" as="textarea" />
            <div style={{ border: `1.5px dashed ${T.border}`, borderRadius: 14, padding: "22px 16px", textAlign: "center", color: T.slate, fontSize: 14 }}>
              ⬆ Upload recent labs (PDF) — <span className="vp-mono" style={{ fontSize: 10.5, textTransform: "uppercase" }}>secure upload · placeholder integration</span>
            </div>
          </div>
        </Card>
        <Card>
          <div className="vp-mono" style={{ fontSize: 11, color: T.teal, textTransform: "uppercase", marginBottom: 14 }}>04 · Consents</div>
          <ConsentSection checks={checks} setChecks={setChecks} />
        </Card>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <LinkBtn href="/schedule" kind="accent">Save & schedule my televisit</LinkBtn>
          <LinkBtn href="/app/patient" kind="ghost">View patient dashboard</LinkBtn>
        </div>
      </div>
    </Section>
  );
}
