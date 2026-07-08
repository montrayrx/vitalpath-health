import { T } from "@/lib/content";
import { Eyebrow, H1, Section, Card, Chip, LinkBtn, PathwayRail, SafetyDisclaimer, Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";

export const metadata = {
  title: "How It Works: Intake, Televisit, Provider Decision",
  description: "Five steps to provider-guided metabolic wellness care: intake, televisit, independent provider decision, licensed pharmacy fulfillment, and follow-up.",
  alternates: { canonical: "/how-it-works" },
  openGraph: { title: "How VitalPath Health Works", description: "Intake → Televisit → Provider decision → Pharmacy fulfillment → Follow-up.", url: "/how-it-works" },
};

const trail = [["/", "Home"], [null, "How it works"]];
const STEPS = [
  ["Intake", "Answer eligibility questions, then complete your full medical history: conditions, medications, allergies, goals, and any recent labs. Takes 10–15 minutes.", "/eligibility", "Start intake"],
  ["Televisit", "Meet a state-licensed clinician by secure video. They review your history with you, answer questions, and assess whether treatment could be appropriate.", "/schedule", "See scheduling"],
  ["Provider decision", "Your clinician independently decides: not eligible, more information needed, lifestyle plan only, or prescription considered. No decision is automatic and no outcome is guaranteed.", "/safety", "How decisions work"],
  ["Pharmacy fulfillment", "If — and only if — a prescription is issued, it is sent to a licensed compounding pharmacy, which independently verifies it before dispensing and shipping.", "/pharmacy-process", "Pharmacy process"],
  ["Follow-up", "Check-ins, secure messaging, dose reviews, and plan adjustments. You may pause or stop any therapy at any time.", "/app/patient", "See dashboard"],
];

export default function HowPage() {
  return (
    <Section>
      <JsonLd data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} />
      <Eyebrow>How it works</Eyebrow>
      <H1 style={{ fontSize: "clamp(30px,4.5vw,46px)" }}>Five steps. One decision-maker: your clinician.</H1>
      <Card style={{ marginTop: 28, padding: "26px 24px 20px" }}>
        <PathwayRail />
      </Card>
      <div style={{ display: "grid", gap: 14, marginTop: 26 }}>
        {STEPS.map(([t, d, dest, cta], i) => (
          <Card key={t} style={{ display: "flex", gap: 18, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div className="vp-mono" style={{ color: i === 2 ? T.teal : T.slate, fontSize: 12, paddingTop: 4, minWidth: 56 }}>Step {i + 1}</div>
            <div style={{ flex: "1 1 300px" }}>
              <div style={{ fontWeight: 700, fontSize: 17, color: T.navy, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                {t} {i === 2 && <Chip tone="teal">The deciding step</Chip>}
              </div>
              <div style={{ color: T.slate, fontSize: 14.5, lineHeight: 1.65, marginTop: 6 }}>{d}</div>
            </div>
            <LinkBtn href={dest} kind="ghost" small>{cta}</LinkBtn>
          </Card>
        ))}
      </div>
      <SafetyDisclaimer style={{ marginTop: 26 }} />
      <div style={{ marginTop: 26, textAlign: "center" }}>
        <LinkBtn href="/eligibility" kind="accent">Start eligibility check</LinkBtn>
      </div>
    </Section>
  );
}
