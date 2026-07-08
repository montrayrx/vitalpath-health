import ScheduleWidget from "@/components/schedule-widget";

export const metadata = {
  title: "Book Your Telehealth Visit",
  description: "Schedule a secure video visit with a Texas-licensed clinician.",
  alternates: { canonical: "/schedule" },
  robots: { index: false }, // transactional flow — keep out of the index
};

export default function SchedulePage() {
  return <ScheduleWidget />;
}
