import { T } from "@/lib/content";
import { Eyebrow, H1, Sub, Section, Card, Btn, Breadcrumbs, JsonLd, breadcrumbLd } from "@/components/ui";
import ContactForm from "@/components/contact-form";

export const metadata = {
  title: "Contact Support",
  description: "Contact Liv 1 Healthcare support for scheduling, billing, and platform questions. Medical questions route to your care team. Emergencies: call 911.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact | Liv 1 Healthcare", description: "Support for scheduling, billing, and platform questions.", url: "/contact" },
};

const trail = [["/", "Home"], [null, "Contact"]];

export default function ContactPage() {
  return (
    <Section style={{ maxWidth: 680 }}>
      <JsonLd data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} />
      <Eyebrow>Contact</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4.5vw,44px)" }}>We&apos;re here to help</H1>
      <Sub>Support handles scheduling, billing, and platform questions. Medical questions are routed to your care team through your dashboard. If this is an emergency, call 911.</Sub>
      <Card style={{ marginTop: 26 }}>
        <ContactForm />
      </Card>
    </Section>
  );
}
