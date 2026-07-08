/* Production scheduling section — external scheduling link (server component).
   Replace the Calendly placeholder URL with the real scheduling link before launch. */
import { T } from "@/lib/content";
import { Eyebrow, H1, Sub, Section, Card, SafetyDisclaimer } from "@/components/ui";

const SCHEDULING_URL = "https://calendly.com/montympharmd/30min"; // TODO: connect real scheduling link before launch

export default function ScheduleWidget() {
  return (
    <Section style={{ maxWidth: 720 }}>
      <Eyebrow>Provider visit scheduling</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4vw,40px)" }}>Book your telehealth visit</H1>
      <Sub>Schedule a secure visit with a licensed clinician. Visit availability depends on Texas licensure, provider availability, and clinical appropriateness.</Sub>
      <Card style={{ marginTop: 26, textAlign: "center", padding: "36px 26px" }}>
        <div className="vp-display" style={{ fontSize: 24, color: T.navy }}>Initial televisit — $149, cash-pay</div>
        <p style={{ fontSize: 14.5, color: T.slate, lineHeight: 1.65, maxWidth: 480, margin: "12px auto 0" }}>
          Your visit is a medical evaluation, not a guaranteed prescription. Prescription treatments are available only if a licensed provider determines they are medically appropriate after reviewing your intake and completing a consultation.
        </p>
        <div style={{ marginTop: 22 }}>
          <a href={SCHEDULING_URL} target="_blank" rel="noopener noreferrer" className="vp-btn"
            style={{ display: "inline-block", borderRadius: 999, padding: "13px 26px", fontSize: 15.5, fontWeight: 600, background: T.teal, color: "#fff", textDecoration: "none" }}>
            Schedule consult
          </a>
        </div>
        <div className="vp-mono" style={{ fontSize: 10.5, color: T.slate, textTransform: "uppercase", marginTop: 14 }}>
          Scheduling link to be connected before launch
        </div>
      </Card>
      <Card style={{ marginTop: 16 }}>
        <div className="vp-mono" style={{ fontSize: 11, color: T.teal, textTransform: "uppercase", marginBottom: 12 }}>Before you book</div>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14.5, color: T.ink, lineHeight: 1.8 }}>
          <li>You must be an adult physically located in Texas at the time of your visit.</li>
          <li>Complete the eligibility check and medical intake first so your clinician can review your history.</li>
          <li>Have a list of your current medications, supplements, and allergies ready.</li>
          <li>Recent labs (last 12 months) are helpful but not required to book.</li>
        </ul>
      </Card>
      <SafetyDisclaimer style={{ marginTop: 20 }} title="Before your visit" />
    </Section>
  );
}
