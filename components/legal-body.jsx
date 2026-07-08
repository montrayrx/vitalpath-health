import { T } from "@/lib/content";
import { Eyebrow, H1, Section, Card } from "@/components/ui";

export default function LegalBody({ kind }) {
  return (
    <Section style={{ maxWidth: 760 }}>
      <Eyebrow>{kind === "privacy" ? "Privacy policy" : "Terms of service"} · placeholder</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4vw,40px)" }}>{kind === "privacy" ? "Privacy Policy" : "Terms of Service"}</H1>
      <Card style={{ marginTop: 24 }}>
        <div style={{ color: T.slate, fontSize: 14.5, lineHeight: 1.75 }}>
          <p style={{ marginTop: 0 }}><b style={{ color: T.navy }}>Placeholder document.</b> Final {kind === "privacy" ? "privacy policy (including HIPAA notice of privacy practices, data handling, retention, and patient rights)" : "terms (including telehealth consent, arbitration, state availability, refund policy, and the independent-provider relationship)"} to be drafted with healthcare counsel before launch.</p>
          {[1, 2, 3, 4].map((i) => (
            <p key={i} style={{ background: "#F3F7F9", borderRadius: 10, padding: "12px 14px" }}>Section {i} — placeholder legal text. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
          ))}
        </div>
      </Card>
    </Section>
  );
}
