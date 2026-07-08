import { T } from "@/lib/content";
import { Eyebrow, H1, Sub, Section, Card, LinkBtn, SafetyDisclaimer, Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";
import PharmacyTracker from "@/components/pharmacy-tracker";

export const metadata = {
  title: "Pharmacy Fulfillment Process: After a Prescription",
  description: "What happens if a prescription is issued: licensed pharmacy verification, transparent pricing before payment, cold-chain shipping, and quality standards.",
  alternates: { canonical: "/pharmacy-process" },
  openGraph: { title: "Pharmacy Fulfillment Process | Liv 1 Healthcare", description: "Independent pharmacy verification, transparent pricing, and quality standards.", url: "/pharmacy-process" },
};

const trail = [["/", "Home"], [null, "Pharmacy fulfillment"]];

export default function PharmacyPage() {
  return (
    <Section style={{ maxWidth: 860 }}>
      <JsonLd data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} />
      <Eyebrow>Pharmacy fulfillment process</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4.5vw,44px)" }}>What happens after a prescription — if one is issued</H1>
      <Sub>Liv 1 Healthcare never dispenses medication. If your provider issues a prescription, it is transmitted to a licensed compounding pharmacy, which performs its own independent verification before anything ships.</Sub>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18, marginTop: 28 }}>
        <Card>
          <div className="vp-mono" style={{ fontSize: 11, color: T.teal, textTransform: "uppercase", marginBottom: 16 }}>Referral status tracker · demo</div>
          <PharmacyTracker stage={1} />
        </Card>
        <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
          {[
            ["Independent verification", "The pharmacy confirms the prescription is valid, reviews it against your profile, and may contact your provider with questions."],
            ["Transparent pricing before payment", "You see the exact medication cost before paying. Choosing to proceed with any prescribed therapy is always up to you."],
            ["Cold-chain shipping where required", "Temperature-sensitive medications ship with appropriate packaging and tracking."],
            ["Quality standards", "Fulfillment is limited to licensed pharmacies operating under applicable federal and state requirements."],
          ].map(([t, d]) => (
            <Card key={t} pad={18}>
              <div style={{ fontWeight: 700, color: T.navy, fontSize: 15 }}>{t}</div>
              <div style={{ fontSize: 13.5, color: T.slate, marginTop: 6, lineHeight: 1.6 }}>{d}</div>
            </Card>
          ))}
        </div>
      </div>
      <SafetyDisclaimer style={{ marginTop: 24 }} />
      <div style={{ marginTop: 24 }}>
        <LinkBtn href="/eligibility" kind="accent">Start eligibility check</LinkBtn>
      </div>
    </Section>
  );
}
