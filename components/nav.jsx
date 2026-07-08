"use client";
/* Site navigation — real <Link> anchors for crawlability; client only for menu state. */
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { T } from "@/lib/content";
import { LinkBtn } from "@/components/ui";

const NAV_LINKS = [
  ["/how-it-works", "How it works"],
  ["/texas", "Texas care"],
  ["/education", "Education"],
  ["/care-categories", "Care categories"],
  ["/pricing", "Pricing"],
  ["/faq", "FAQ"],
];

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const link = (to, label) => {
    const active = pathname === to;
    return (
      <Link key={to} href={to} onClick={() => setMobileOpen(false)}
        style={{ fontSize: 14.5, fontWeight: active ? 700 : 500, color: active ? T.teal : T.ink, padding: "6px 2px", textDecoration: "none" }}>
        {label}
      </Link>
    );
  };
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,.94)", backdropFilter: "blur(8px)", borderBottom: `1px solid ${T.border}` }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "12px 20px", display: "flex", alignItems: "center", gap: 20 }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
          <span aria-hidden style={{ minWidth: 26, height: 26, padding: "0 5px", borderRadius: 8, background: T.navy, color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, letterSpacing: ".02em" }}>L1</span>
          <span className="vp-display" style={{ fontSize: 21, color: T.navy }}>Liv 1 <em style={{ color: T.teal }}>Healthcare</em></span>
        </Link>
        <nav style={{ display: "flex", gap: 18, marginLeft: "auto", alignItems: "center" }}>
          <div className="vp-desktop-only" style={{ gap: 18, alignItems: "center" }}>
            {NAV_LINKS.map(([to, l]) => link(to, l))}
            <LinkBtn href="/eligibility" kind="accent" small>Start eligibility check</LinkBtn>
          </div>
          <button aria-label="Menu" onClick={() => setMobileOpen(!mobileOpen)}
            className="vp-mobile-only" style={{ background: "none", border: `1px solid ${T.border}`, borderRadius: 10, padding: "7px 12px", cursor: "pointer", fontSize: 16 }}>
            {mobileOpen ? "✕" : "☰"}
          </button>
        </nav>
      </div>
      {mobileOpen && (
        <div style={{ borderTop: `1px solid ${T.border}`, background: "#fff", padding: "14px 20px 20px", display: "grid", gap: 8 }}>
          {NAV_LINKS.map(([to, l]) => link(to, l))}
          <LinkBtn href="/eligibility" kind="accent" style={{ marginTop: 8 }}>Start eligibility check</LinkBtn>
        </div>
      )}
    </header>
  );
}
