"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { T } from "@/lib/content";
import { Eyebrow, H1, Sub, Section, Card, Btn, SafetyDisclaimer } from "@/components/ui";

export default function ScheduleWidget() {
  const router = useRouter();
  const [day, setDay] = useState(null);
  const [slot, setSlot] = useState(null);
  const days = ["Wed Jul 8", "Thu Jul 9", "Fri Jul 10", "Sat Jul 11", "Mon Jul 13"];
  const slots = ["8:30 AM", "10:00 AM", "12:15 PM", "3:45 PM", "5:30 PM", "7:00 PM"];
  return (
    <Section style={{ maxWidth: 780 }}>
      <Eyebrow>Provider visit scheduling · mockup</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4vw,40px)" }}>Book your telehealth visit</H1>
      <Sub>A 20–30 minute secure video visit with a clinician licensed in your state. <span className="vp-mono" style={{ fontSize: 11, textTransform: "uppercase", color: T.teal }}>Scheduling & video · placeholder integrations</span></Sub>
      <Card style={{ marginTop: 26 }}>
        <div style={{ fontWeight: 700, color: T.navy, marginBottom: 12 }}>1 · Pick a day</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {days.map((d) => (
            <button key={d} onClick={() => setDay(d)} style={{ padding: "10px 16px", borderRadius: 12, border: `1px solid ${day === d ? T.teal : T.border}`, background: day === d ? T.tealTint : "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 600, color: T.navy }}>{d}</button>
          ))}
        </div>
        <div style={{ fontWeight: 700, color: T.navy, margin: "22px 0 12px" }}>2 · Pick a time</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {slots.map((s) => (
            <button key={s} onClick={() => setSlot(s)} style={{ padding: "10px 16px", borderRadius: 12, border: `1px solid ${slot === s ? T.teal : T.border}`, background: slot === s ? T.tealTint : "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: 14, color: T.navy }}>{s}</button>
          ))}
        </div>
        <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <Btn kind="accent" disabled={!(day && slot)} onClick={() => router.push("/app/patient")}>
            Confirm visit — $149 <span style={{ fontWeight: 400, opacity: .85 }}>(cash-pay)</span>
          </Btn>
          <span className="vp-mono" style={{ fontSize: 10.5, color: T.slate, textTransform: "uppercase" }}>Payment · placeholder integration</span>
        </div>
      </Card>
      <SafetyDisclaimer style={{ marginTop: 20 }} title="Before your visit" />
    </Section>
  );
}
