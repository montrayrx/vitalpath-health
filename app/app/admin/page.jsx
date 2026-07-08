import AdminDashboard from "@/components/admin-dashboard";
export const metadata = { title: "Admin Dashboard", robots: { index: false }, alternates: { canonical: "/app/admin" } };
export default function Page() { return <AdminDashboard />; }
