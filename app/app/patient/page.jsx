import PatientDashboard from "@/components/patient-dashboard";
export const metadata = { title: "Patient Dashboard", robots: { index: false }, alternates: { canonical: "/app/patient" } };
export default function Page() { return <PatientDashboard />; }
