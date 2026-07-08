import { FAQ_ITEMS } from "@/lib/content";
import { Eyebrow, H1, Section, Breadcrumbs, JsonLd, breadcrumbLd, faqLd } from "@/components/ui";
import FAQAccordion from "@/components/faq-accordion";

export const metadata = {
  title: "FAQ: Prescriptions, Pricing, and How Care Works",
  description: "Honest answers: prescriptions are never guaranteed, compounded medications are not FDA-approved, cash-pay pricing, state availability, and stopping therapy.",
  alternates: { canonical: "/faq" },
  openGraph: { title: "FAQ | Liv 1 Healthcare", description: "Honest answers before you begin.", url: "/faq" },
};

const trail = [["/", "Home"], [null, "FAQ"]];

export default function FAQPage() {
  return (
    <Section style={{ maxWidth: 780 }}>
      <JsonLd data={breadcrumbLd(trail)} />
      <JsonLd data={faqLd(FAQ_ITEMS)} />
      <Breadcrumbs trail={trail} />
      <Eyebrow>FAQ</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4.5vw,44px)" }}>Frequently asked questions</H1>
      <div style={{ marginTop: 26 }}><FAQAccordion items={FAQ_ITEMS} /></div>
    </Section>
  );
}
