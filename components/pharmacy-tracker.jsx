import { T } from "@/lib/content";
import { Chip } from "@/components/ui";

export default function PharmacyTracker({ stage = 1 }) {
  const stages = ["Prescription received by pharmacy", "Pharmacist verification", "Compounding & quality check", "Payment & shipping confirmed", "Shipped with tracking"];
  return (
    <div style={{ display: "grid", gap: 0 }}>
      {stages.map((s, i) => (
        <div key={s} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 13, height: 13, borderRadius: 99, background: i <= stage ? T.teal : "#fff", border: `2px solid ${i <= stage ? T.teal : T.border}`, marginTop: 3 }} />
            {i < stages.length - 1 && <div style={{ width: 2, height: 30, background: i < stage ? T.teal : T.border }} />}
          </div>
          <div style={{ fontSize: 14, color: i <= stage ? T.navy : T.slate, fontWeight: i === stage ? 700 : 500, paddingBottom: 14 }}>
            {s} {i === stage && <Chip tone="teal">Current</Chip>}
          </div>
        </div>
      ))}
    </div>
  );
}
