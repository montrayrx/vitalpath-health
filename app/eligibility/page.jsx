import Quiz from "@/components/quiz";

export const metadata = {
  title: "Eligibility Check: Start Your Evaluation",
  description: "A free 3-minute eligibility check for Texas adults — confirm availability, share basics, and route to a licensed provider evaluation. No account required.",
  alternates: { canonical: "/eligibility" },
  openGraph: { title: "Start Your Eligibility Check | Liv 1 Healthcare", description: "Free 3-minute screening — no account required.", url: "/eligibility" },
};

export default function EligibilityPage() {
  return <Quiz />;
}
