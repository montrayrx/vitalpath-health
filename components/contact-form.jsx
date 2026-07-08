"use client";
import { T } from "@/lib/content";
import { Btn } from "@/components/ui";

const Field = ({ label, placeholder, as }) => (
  <label style={{ display: "grid", gap: 6, fontSize: 13.5, fontWeight: 600, color: T.navy }}>
    {label}
    {as === "textarea"
      ? <textarea rows={3} placeholder={placeholder} style={{ padding: "11px 13px", borderRadius: 12, border: `1px solid ${T.border}`, fontFamily: "inherit", fontSize: 14.5, resize: "vertical" }} />
      : <input placeholder={placeholder} style={{ padding: "11px 13px", borderRadius: 12, border: `1px solid ${T.border}`, fontFamily: "inherit", fontSize: 14.5 }} />}
  </label>
);

export default function ContactForm() {
  return (
    <form onSubmit={(e) => e.preventDefault()} style={{ display: "grid", gap: 14 }}>
      <Field label="Name" placeholder="Placeholder" />
      <Field label="Email" placeholder="Placeholder" />
      <Field label="How can we help?" placeholder="Placeholder — no health information, please" as="textarea" />
      <Btn kind="accent" type="submit" style={{ justifySelf: "start" }}>Send message</Btn>
      <div className="vp-mono" style={{ fontSize: 10.5, color: T.slate, textTransform: "uppercase" }}>Support inbox · placeholder integration</div>
    </form>
  );
}
