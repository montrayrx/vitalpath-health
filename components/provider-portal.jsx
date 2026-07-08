"use client";
import { useState } from "react";
import { T, PROVIDER_QUEUE, DECISIONS } from "@/lib/content";
import { Eyebrow, H1, Section, Card, Chip, Btn } from "@/components/ui";

export default function ProviderPortal() {
  const [sel, setSel] = useState(0);
  const [decisions, setDecisions] = useState({});
  const p = PROVIDER_QUEUE[sel];
  return (
    <Section wide>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
        <div>
          <Eyebrow>Provider portal · mockup</Eyebrow>
          <H1 style={{ fontSize: "clamp(26px,4vw,38px)" }}>Clinical review</H1>
        </div>
        <Chip tone="navy">Dr. A. Reyes, NP · Demo data</Chip>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(230px, 300px) 1fr", gap: 16, marginTop: 24, alignItems: "start" }}>
        <Card pad={12}>
          <div className="vp-mono" style={{ fontSize: 10.5, color: T.slate, textTransform: "uppercase", padding: "6px 10px" }}>New patient queue · {PROVIDER_QUEUE.length}</div>
          {PROVIDER_QUEUE.map((q, i) => (
            <button key={q.name} onClick={() => setSel(i)} style={{ display: "block", width: "100%", textAlign: "left", background: sel === i ? T.tealTint : "transparent", border: "none", borderRadius: 12, padding: "12px 10px", cursor: "pointer", fontFamily: "inherit" }}>
              <div style={{ fontWeight: 700, fontSize: 14.5, color: T.navy }}>{q.name}</div>
              <div style={{ fontSize: 12.5, color: T.slate, marginTop: 2 }}>{q.cat}</div>
              <div style={{ marginTop: 6, display: "flex", gap: 6, flexWrap: "wrap" }}>
                {q.flags.length ? <Chip tone="amber">{q.flags.length} flag{q.flags.length > 1 ? "s" : ""}</Chip> : <Chip tone="teal">No flags</Chip>}
                {decisions[i] && <Chip tone="navy">{decisions[i]}</Chip>}
              </div>
            </button>
          ))}
        </Card>
        <div style={{ display: "grid", gap: 14 }}>
          <Card>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
              <div>
                <div className="vp-display" style={{ fontSize: 24, color: T.navy }}>{p.name}</div>
                <div style={{ fontSize: 13.5, color: T.slate, marginTop: 2 }}>{p.cat} · {p.visit}</div>
              </div>
              <Chip tone="teal">Intake complete</Chip>
            </div>
            {p.flags.length > 0 && (
              <div style={{ background: T.amberTint, border: "1px solid #EAD3AE", borderRadius: 12, padding: "12px 14px", marginTop: 14 }}>
                <div className="vp-mono" style={{ fontSize: 10.5, color: T.amber, textTransform: "uppercase", marginBottom: 6 }}>Contraindication flags</div>
                {p.flags.map((f) => <div key={f} style={{ fontSize: 13.5, color: T.ink }}>⚑ {f}</div>)}
              </div>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginTop: 14 }}>
              {[["Medications", p.meds], ["Allergies", p.allergies], ["Labs uploaded", `${p.labs} document${p.labs === 1 ? "" : "s"}`], ["Visit status", p.visit]].map(([t, v]) => (
                <div key={t} style={{ background: "#F3F7F9", borderRadius: 12, padding: "12px 14px" }}>
                  <div className="vp-mono" style={{ fontSize: 10, color: T.slate, textTransform: "uppercase" }}>{t}</div>
                  <div style={{ fontSize: 14, color: T.navy, fontWeight: 600, marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <div className="vp-mono" style={{ fontSize: 11, color: T.teal, textTransform: "uppercase", marginBottom: 12 }}>Clinical decision — provider only</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {DECISIONS.map((d) => (
                <button key={d} onClick={() => setDecisions({ ...decisions, [sel]: d })} style={{ padding: "9px 14px", borderRadius: 999, border: `1px solid ${decisions[sel] === d ? T.teal : T.border}`, background: decisions[sel] === d ? T.tealTint : "#fff", cursor: "pointer", fontFamily: "inherit", fontSize: 13.5, fontWeight: 600, color: T.navy }}>{d}</button>
              ))}
            </div>
            <div style={{ marginTop: 14, fontSize: 13, color: T.slate, lineHeight: 1.6 }}>
              Decision notes and patient-facing explanation required before submission. Prescriptions, if considered, are issued through the e-prescribing integration and routed to a licensed pharmacy.
            </div>
            <div style={{ marginTop: 12, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <Btn kind="primary" small>Submit decision</Btn>
              <span className="vp-mono" style={{ fontSize: 10.5, color: T.slate, textTransform: "uppercase" }}>e-prescribing · placeholder integration</span>
            </div>
          </Card>
          <Card>
            <div className="vp-mono" style={{ fontSize: 11, color: T.slate, textTransform: "uppercase", marginBottom: 12 }}>Pharmacy prescription status</div>
            <div style={{ fontSize: 14, color: T.slate }}>No active prescription for this patient. Status will appear here after a prescription is issued and acknowledged by the pharmacy.</div>
          </Card>
        </div>
      </div>
    </Section>
  );
}
