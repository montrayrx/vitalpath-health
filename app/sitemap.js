import { SITE_URL, ARTICLES, SERVICE_SLUGS } from "@/lib/content";

export default function sitemap() {
  const now = new Date();
  const core = [
    ["/", 1.0], ["/how-it-works", 0.9], ["/eligibility", 0.9],
    ["/texas", 0.9], ["/education", 0.9],
    ["/care-categories", 0.8], ["/pricing", 0.8], ["/safety", 0.7],
    ["/pharmacy-process", 0.7], ["/faq", 0.7], ["/editorial-standards", 0.5],
    ["/contact", 0.5], ["/privacy", 0.3], ["/terms", 0.3],
  ];
  const texas = Object.keys(SERVICE_SLUGS).map((slug) => [`/texas/${slug}`, 0.9]);
  const articles = ARTICLES.map((a) => [`/education/${a.slug}`, 0.8]);
  return [...core, ...texas, ...articles].map(([path, priority]) => ({
    url: SITE_URL + path,
    lastModified: now,
    changeFrequency: path.startsWith("/education/") ? "monthly" : "weekly",
    priority,
  }));
}
