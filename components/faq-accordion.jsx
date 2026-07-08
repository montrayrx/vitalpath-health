"use client";
import { useState } from "react";
import { T } from "@/lib/content";
import { Card } from "@/components/ui";

export default function FAQAccordion({ items, limit }) {
  const [open, setOpen] = useState(null);
  const list = limit ? items.slice(0, limit) : items;
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {list.map((it, i) => (
        <Card key={it.q} pad={0}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}
            style={{ width: "100%", textAlign: "left", background: "none", border: "none", padding: "18px 22px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, fontFamily: "inherit" }}>
            <span style={{ fontWeight: 600, fontSize: 15.5, color: T.navy }}>{it.q}</span>
            <span aria-hidden style={{ color: T.teal, fontSize: 20, lineHeight: 1, transform: open === i ? "rotate(45deg)" : "none", transition: "transform .15s" }}>+</span>
          </button>
          {open === i && <div style={{ padding: "0 22px 20px", color: T.slate, fontSize: 14.5, lineHeight: 1.65 }}>{it.a}</div>}
        </Card>
      ))}
    </div>
  );
}
