import { SITE_URL } from "@/lib/content";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Private/app and transactional flows should not be indexed.
        disallow: ["/app/", "/intake", "/schedule", "/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    // Placeholder: revisit rules with counsel/marketing before launch.
  };
}
