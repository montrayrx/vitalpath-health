"use client";
import { T } from "@/lib/content";
import { Eyebrow, H1, Section, Card, Chip } from "@/components/ui";

export default function AdminDashboard() {
  return (
    <Section wide>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
        <div>
          <Eyebrow>Admin dashboard · mockup</Eyebrow>
          <H1 style={{ fontSize: "clamp(26px,4vw,38px)" }}>Operations overview</H1>
        </div>
        <Chip tone="navy">Demo · placeholder data</Chip>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginTop: 24 }}>
        {[["Leads", "128"], ["Completed intakes", "54"], ["Scheduled visits", "31"], ["Provider review pending", "9"], ["Pharmacy fulfillment pending", "6"]].map(([t, v]) => (
          <Card key={t} pad={18}>
            <div className="vp-mono" style={{ fontSize: 10, color: T.slate, textTransform: "uppercase" }}>{t}</div>
            <div className="vp-display" style={{ fontSize: 34, color: T.navy, marginTop: 4 }}>{v}</div>
          </Card>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 14, marginTop: 14 }}>
        <Card>
          <div style={{ fontWeight: 700, color: T.navy, marginBottom: 12 }}>Funnel this week</div>
          {[["Landing → eligibility check", 62], ["Eligibility → intake complete", 42], ["Intake → visit scheduled", 57], ["Visit → provider decision", 90]].map(([t, v]) => (
            <div key={t} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: T.slate }}><span>{t}</span><span className="vp-mono" style={{ fontSize: 11 }}>{v}%</span></div>
              <div style={{ height: 7, background: "#EEF2F6", borderRadius: 99, marginTop: 5 }}><div style={{ height: 7, width: `${v}%`, background: T.teal, borderRadius: 99 }} /></div>
            </div>
          ))}
          <div style={{ fontSize: 12.5, color: T.slate }}>Revenue overview · <span className="vp-mono" style={{ fontSize: 10.5, textTransform: "uppercase" }}>placeholder — connects to payments</span></div>
        </Card>
        <Card>
          <div style={{ fontWeight: 700, color: T.navy, marginBottom: 12 }}>Compliance task checklist</div>
          {[
            ["State licensure map reviewed (monthly)", true],
            ["Marketing claims audit — no outcome guarantees", true],
            ["Consent-form version current", true],
            ["Provider-agreement renewals", false],
            ["Pharmacy agreement & licensure verification", false],
            ["Ad copy review: prohibited-phrase screen", true],
          ].map(([t, done]) => (
            <label key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 13.5, color: T.ink, padding: "6px 0", lineHeight: 1.5 }}>
              <input type="checkbox" defaultChecked={done} style={{ marginTop: 2, accentColor: T.teal }} /> {t}
            </label>
          ))}
        </Card>
        <Card>
          <div style={{ fontWeight: 700, color: T.navy, marginBottom: 12 }}>Pharmacy fulfillment queue</div>
          {[["RX-1042 · verification", "amber"], ["RX-1041 · compounding", "teal"], ["RX-1039 · shipped", "navy"]].map(([t, tone]) => (
            <div key={t} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: `1px solid ${T.border}` }}>
              <span className="vp-mono" style={{ fontSize: 12, color: T.ink }}>{t.split(" · ")[0]}</span>
              <Chip tone={tone}>{t.split(" · ")[1]}</Chip>
            </div>
          ))}
          <div style={{ fontSize: 12.5, color: T.slate, marginTop: 12 }}>Admins see status only — never clinical decision-making. Medication decisions remain with providers and pharmacists.</div>
        </Card>
      </div>
    </Section>
  );
}
