import ScheduleWidget from "@/components/schedule-widget";

export const metadata = {
  title: "Book Your Telehealth Visit",
  description: "Schedule a secure video visit with a Texas-licensed clinician.",
  alternates: { canonical: "/schedule" },
};

export default function SchedulePage() {
  return <ScheduleWidget />;
}
