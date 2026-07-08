import IntakeForm from "@/components/intake-form";

export const metadata = {
  title: "Medical Intake",
  description: "Complete your medical history before your provider visit.",
  alternates: { canonical: "/intake" },
  robots: { index: false }, // transactional flow — keep out of the index
};

export default function IntakePage() {
  return <IntakeForm />;
}
