/* Shared, server-safe UI primitives — visually identical to the prototype.
   Navigation elements render real <Link> anchors so every page is crawlable. */
import Link from "next/link";
import { T, COMPLIANCE_LINES, PATH_STEPS, href, SITE_URL } from "@/lib/content";

export const Eyebrow = ({ children, color = T.teal }) => (
  <div className="vp-mono uppercase" style={{ fontSize: 11, color, marginBottom: 10 }}>{children}</div>
);

export const H1 = ({ children, style }) => (
  <h1 className="vp-display" style={{ fontSize: "clamp(34px, 5.5vw, 56px)", lineHeight: 1.08, color: T.navy, margin: 0, ...style }}>{children}</h1>
);

export const H2 = ({ children, style }) => (
  <h2 className="vp-display" style={{ fontSize: "clamp(26px, 3.6vw, 38px)", lineHeight: 1.12, color: T.navy, margin: 0, ...style }}>{children}</h2>
);

export const Sub = ({ children, style }) => (
  <p style={{ color: T.slate, fontSize: 17, lineHeight: 1.6, margin: "14px 0 0", maxWidth: 640, ...style }}>{children}</p>
);

export const Card = ({ children, style, pad = 24 }) => (
  <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 18, padding: pad, ...style }}>{children}</div>
);

export const btnStyle = (kind = "primary", small = false) => {
  const base = {
    display: "inline-block", borderRadius: 999, padding: small ? "9px 18px" : "13px 26px",
    fontSize: small ? 14 : 15.5, fontWeight: 600, cursor: "pointer",
    border: "1px solid transparent", fontFamily: "inherit", textDecoration: "none", textAlign: "center",
  };
  const kinds = {
    primary: { background: T.navy, color: "#fff" },
    accent: { background: T.teal, color: "#fff" },
    ghost: { background: "transparent", color: T.navy, border: `1px solid ${T.border}` },
    text: { background: "transparent", color: T.teal, padding: small ? "9px 6px" : "13px 8px" },
  };
  return { ...base, ...kinds[kind] };
};

/* Crawlable button-styled link */
export const LinkBtn = ({ children, href: to, kind = "primary", small, style }) => (
  <Link href={to} className="vp-btn" style={{ ...btnStyle(kind, small), ...style }}>{children}</Link>
);

/* Real button — for client interactions only */
export const Btn = ({ children, kind = "primary", onClick, style, small, type = "button", disabled }) => (
  <button type={type} onClick={onClick} disabled={disabled} className="vp-btn"
    style={{ ...btnStyle(kind, small), opacity: disabled ? 0.45 : 1, ...style }}>{children}</button>
);

export const Chip = ({ children, tone = "neutral" }) => {
  const tones = {
    neutral: { bg: "#EEF2F6", fg: T.slate },
    teal: { bg: T.tealTint, fg: T.teal },
    amber: { bg: T.amberTint, fg: T.amber },
    red: { bg: T.redTint, fg: T.red },
    navy: { bg: "#E8EEF5", fg: T.navy },
  };
  const t = tones[tone];
  return (
    <span className="vp-mono" style={{ background: t.bg, color: t.fg, fontSize: 10.5, padding: "4px 10px", borderRadius: 999, textTransform: "uppercase", whiteSpace: "nowrap" }}>{children}</span>
  );
};

export const Section = ({ children, style, wide, id }) => (
  <section id={id} style={{ maxWidth: wide ? 1180 : 1040, margin: "0 auto", padding: "56px 20px", ...style }}>{children}</section>
);

export const DemoBanner = () => (
  <div className="vp-mono" style={{ background: T.navy, color: "#B9CBDD", fontSize: 10.5, textAlign: "center", padding: "7px 12px", textTransform: "uppercase" }}>
    Pre-launch preview · Placeholder data only · Do not enter real health information
  </div>
);

/* Signature: Care Pathway rail — step 3 (provider decision) always emphasized */
export const PathwayRail = ({ active = -1, compact }) => (
  <div style={{ display: "flex", alignItems: "flex-start", gap: 0, overflowX: "auto", paddingBottom: 4 }}>
    {PATH_STEPS.map((s, i) => {
      const isDecision = i === 2;
      const done = active > i;
      const current = active === i;
      return (
        <div key={s} style={{ display: "flex", alignItems: "flex-start", flex: "1 0 auto", minWidth: compact ? 92 : 120 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
              <div style={{ height: 2, flex: 1, background: i === 0 ? "transparent" : done || current ? T.teal : T.border }} />
              <div style={{
                width: isDecision ? 18 : 12, height: isDecision ? 18 : 12, borderRadius: 999,
                background: done ? T.teal : current ? T.teal : "#fff",
                border: `2px solid ${done || current ? T.teal : isDecision ? T.navy : T.border}`,
                boxShadow: isDecision ? `0 0 0 5px ${T.tealTint}` : "none", flexShrink: 0,
              }} />
              <div style={{ height: 2, flex: 1, background: i === PATH_STEPS.length - 1 ? "transparent" : done ? T.teal : T.border }} />
            </div>
            <div style={{ marginTop: 10, textAlign: "center", padding: "0 6px" }}>
              <div style={{ fontSize: compact ? 12 : 13, fontWeight: isDecision ? 700 : 500, color: isDecision ? T.navy : T.slate, lineHeight: 1.25 }}>{s}</div>
              {isDecision && !compact && (
                <div className="vp-mono" style={{ fontSize: 9.5, color: T.teal, marginTop: 4, textTransform: "uppercase" }}>Licensed clinician decides</div>
              )}
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

export const SafetyDisclaimer = ({ title = "Important medical information", style }) => (
  <div style={{ background: T.tealTint, border: `1px solid #CBE4DE`, borderRadius: 18, padding: "22px 24px", ...style }}>
    <div className="vp-mono" style={{ fontSize: 11, color: T.teal, textTransform: "uppercase", marginBottom: 12 }}>{title}</div>
    <ul style={{ margin: 0, paddingLeft: 18, color: T.ink, fontSize: 14, lineHeight: 1.65, display: "grid", gap: 6 }}>
      {COMPLIANCE_LINES.map((l) => <li key={l}>{l}</li>)}
    </ul>
  </div>
);

/* Crawlable breadcrumb links */
export const Breadcrumbs = ({ trail }) => (
  <nav aria-label="Breadcrumb" style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", fontSize: 12.5, color: T.slate, marginBottom: 18 }}>
    {trail.map(([to, label], i) => (
      <span key={label} style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
        {i > 0 && <span aria-hidden>›</span>}
        {to
          ? <Link href={to} style={{ fontSize: 12.5, color: T.teal, textDecoration: "none" }}>{label}</Link>
          : <span style={{ color: T.navy, fontWeight: 600 }}>{label}</span>}
      </span>
    ))}
  </nav>
);

export const RelatedLinks = ({ items }) => (
  <Card style={{ marginTop: 22 }}>
    <div className="vp-mono" style={{ fontSize: 11, color: T.teal, textTransform: "uppercase", marginBottom: 12 }}>Related pages</div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {items.map(([id, label]) => (
        <LinkBtn key={label} href={href(id)} kind="ghost" small>{label}</LinkBtn>
      ))}
    </div>
  </Card>
);

export const TexasAvailability = ({ style }) => (
  <Card style={{ background: "#F3F7F9", border: "none", ...style }}>
    <div className="vp-mono" style={{ fontSize: 11, color: T.teal, textTransform: "uppercase", marginBottom: 10 }}>Texas availability</div>
    <p style={{ margin: 0, fontSize: 14, color: T.ink, lineHeight: 1.65 }}>
      VitalPath currently focuses on adults located in Texas. Telehealth visits are conducted by clinicians licensed in Texas, and visit availability depends on provider licensure, state law, and clinical appropriateness. Serving patients across the state, including Dallas–Fort Worth, Houston, Austin, San Antonio, and El Paso <span className="vp-mono" style={{ fontSize: 10, textTransform: "uppercase", color: T.slate }}>(cities-served placeholder)</span>.
    </p>
    <div style={{ marginTop: 12 }}>
      <LinkBtn href="/texas" kind="text" small>Texas care overview →</LinkBtn>
    </div>
  </Card>
);

export const SoftCTA = ({ text = "Not sure if this applies to you? The eligibility check takes about 3 minutes." }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between", background: T.tealTint, border: "1px solid #CBE4DE", borderRadius: 14, padding: "14px 18px", margin: "22px 0" }}>
    <span style={{ fontSize: 14, color: T.ink }}>{text}</span>
    <LinkBtn href="/eligibility" kind="accent" small>Start eligibility check</LinkBtn>
  </div>
);

/* JSON-LD structured data */
export const JsonLd = ({ data }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
);

export const breadcrumbLd = (trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([to, label], i) => ({
    "@type": "ListItem", position: i + 1, name: label,
    ...(to ? { item: SITE_URL + to } : {}),
  })),
});

export const faqLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question", name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
