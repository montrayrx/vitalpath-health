/* Server component — crawlable footer links + sitewide compliance copy */
import Link from "next/link";
import { T, COMPLIANCE_LINES } from "@/lib/content";

const Col = ({ title, links }) => (
  <div>
    <div className="vp-mono" style={{ fontSize: 10.5, textTransform: "uppercase", color: "#7FD1C3", marginBottom: 10 }}>{title}</div>
    {links.map(([to, l]) => (
      <Link key={to} href={to} style={{ display: "block", color: "#C6D4E2", fontSize: 13.5, padding: "4px 0", textDecoration: "none" }}>{l}</Link>
    ))}
  </div>
);

export default function Footer() {
  return (
    <footer style={{ background: T.navy, color: "#C6D4E2", marginTop: 40 }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "48px 20px 34px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 28 }}>
          <div>
            <div className="vp-display" style={{ color: "#fff", fontSize: 22, marginBottom: 10 }}>VitalPath <em style={{ color: "#7FD1C3" }}>Health</em></div>
            <p style={{ fontSize: 13, lineHeight: 1.6, margin: 0 }}>A care-coordination platform connecting patients with independent licensed clinicians and licensed pharmacies. Cash-pay. No insurance billed.</p>
          </div>
          <Col title="Care" links={[["/how-it-works", "How it works"], ["/texas", "Texas care"], ["/education", "Education hub"], ["/care-categories", "Care categories"], ["/pricing", "Pricing"], ["/schedule", "Book a visit"]]} />
          <Col title="Trust" links={[["/safety", "Safety & medical review"], ["/pharmacy-process", "Pharmacy fulfillment"], ["/faq", "FAQ"], ["/editorial-standards", "How we review content"], ["/contact", "Contact"]]} />
          <Col title="Legal" links={[["/privacy", "Privacy policy"], ["/terms", "Terms of service"], ["/sitemap.xml", "Sitemap"]]} />
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.14)", marginTop: 34, paddingTop: 22, fontSize: 12, lineHeight: 1.7, color: "#9FB4C8" }}>
          {COMPLIANCE_LINES.map((l) => <div key={l}>{l}</div>)}
          <div style={{ marginTop: 12 }}>If you are experiencing a medical emergency, call 911. © 2026 VitalPath Health (pre-launch preview). All data shown is placeholder data.</div>
        </div>
      </div>
    </footer>
  );
}
