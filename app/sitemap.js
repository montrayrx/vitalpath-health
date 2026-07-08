const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://liv1healthcare.com";
const routes = [
  "",
  "/texas",
  "/texas/weight-management",
  "/texas/metabolic-health",
  "/texas/longevity",
  "/texas/peptide-therapy-evaluation",
  "/education",
  "/education/what-is-metabolic-health",
  "/education/labs-for-metabolic-health",
  "/education/insulin-resistance-explained",
  "/education/medical-weight-loss-telehealth-texas",
  "/education/why-weight-regain-happens",
  "/education/glp-1-questions-to-ask-provider",
  "/education/what-is-longevity-medicine",
  "/education/muscle-metabolism-aging",
  "/education/what-are-peptides",
  "/education/what-to-know-before-peptide-therapy",
  "/education/research-peptides-risks",
  "/education/compounded-medications-safety",
  "/how-it-works",
  "/pricing",
  "/faq",
  "/safety",
  "/contact",
  "/schedule",
  "/eligibility",
];
export default function sitemap() {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/texas") ? 0.9 : route.startsWith("/education") ? 0.7 : 0.6,
  }));
}
