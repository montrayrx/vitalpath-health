"use client";
import { T } from "@/lib/content";
import { Eyebrow, H1, Section, Card, Chip, LinkBtn, Btn, PathwayRail } from "@/components/ui";

export default function PatientDashboard() {
  return (
    <Section wide>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
        <div>
          <Eyebrow>Patient dashboard · mockup</Eyebrow>
          <H1 style={{ fontSize: "clamp(26px,4vw,38px)" }}>Welcome back, Jordan</H1>
        </div>
        <Chip tone="navy">Demo · placeholder data</Chip>
      </div>
      <Card style={{ marginTop: 22, padding: "24px 22px 18px" }}>
        <div className="vp-mono" style={{ fontSize: 10.5, color: T.slate, textTransform: "uppercase", marginBottom: 16 }}>Where you are in your care pathway</div>
        <PathwayRail active={2} compact />
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 14, marginTop: 16 }}>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontWeight: 700, color: T.navy }}>Appointment</div><Chip tone="teal">Completed</Chip>
          </div>
          <div style={{ fontSize: 14, color: T.slate, marginTop: 10, lineHeight: 1.6 }}>Televisit with Dr. A. Reyes, NP<br />Mon Jul 6 · 3:45 PM · 24 min</div>
          <LinkBtn href="/schedule" kind="text" small>Book follow-up →</LinkBtn>
        </Card>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontWeight: 700, color: T.navy }}>Intake</div><Chip tone="teal">Complete</Chip>
          </div>
          <div style={{ fontSize: 14, color: T.slate, marginTop: 10, lineHeight: 1.6 }}>History, medications, allergies, and 2 lab documents on file. Last updated Jul 5.</div>
          <LinkBtn href="/intake" kind="text" small>Update intake →</LinkBtn>
        </Card>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontWeight: 700, color: T.navy }}>Provider decision</div><Chip tone="amber">Under review</Chip>
          </div>
          <div style={{ fontSize: 14, color: T.slate, marginTop: 10, lineHeight: 1.6 }}>Your clinician is finalizing your plan. Possible outcomes include a lifestyle-only plan, a request for labs, or — if medically appropriate — a prescription.</div>
        </Card>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontWeight: 700, color: T.navy }}>Prescription status</div><Chip>Pending decision</Chip>
          </div>
          <div style={{ fontSize: 14, color: T.slate, marginTop: 10, lineHeight: 1.6 }}>No prescription has been issued. If your provider prescribes therapy, pharmacy verification and pricing appear here — and proceeding is always your choice.</div>
          <LinkBtn href="/pharmacy-process" kind="text" small>How fulfillment works →</LinkBtn>
        </Card>
        <Card>
          <div style={{ fontWeight: 700, color: T.navy }}>Follow-up reminders</div>
          <ul style={{ margin: "10px 0 0", paddingLeft: 18, fontSize: 14, color: T.slate, lineHeight: 1.8 }}>
            <li>Check-in survey · opens Jul 20</li>
            <li>Lab recheck reminder · Oct 2026</li>
          </ul>
        </Card>
        <Card>
          <div style={{ fontWeight: 700, color: T.navy }}>Support messages</div>
          <div style={{ background: "#F3F7F9", borderRadius: 12, padding: 14, marginTop: 10, fontSize: 13.5, color: T.ink, lineHeight: 1.6 }}>
            <b>Care team:</b> Hi Jordan — your visit notes are in. Your provider will post a decision within 1 business day. Questions welcome anytime.
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <input placeholder="Write a message (placeholder)" style={{ flex: 1, padding: "10px 12px", borderRadius: 10, border: `1px solid ${T.border}`, fontFamily: "inherit", fontSize: 13.5 }} />
            <Btn kind="primary" small>Send</Btn>
          </div>
        </Card>
      </div>
    </Section>
  );
}
