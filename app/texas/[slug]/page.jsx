import { notFound } from "next/navigation";
import { SERVICE_PAGES, SERVICE_SLUGS } from "@/lib/content";
import ServiceBody from "@/components/service-body";

export function generateStaticParams() {
  return Object.keys(SERVICE_SLUGS).map((slug) => ({ slug }));
}
export const dynamicParams = false;

export function generateMetadata({ params }) {
  const id = SERVICE_SLUGS[params.slug];
  if (!id) return {};
  const d = SERVICE_PAGES[id];
  return {
    title: { absolute: `${d.seoTitle} | Liv 1 Healthcare` },
    description: d.meta,
    alternates: { canonical: d.route },
    openGraph: { title: d.seoTitle, description: d.meta, url: d.route, type: "website" },
    keywords: [d.keyword],
  };
}

export default function TexasServicePage({ params }) {
  const id = SERVICE_SLUGS[params.slug];
  if (!id) notFound();
  return <ServiceBody id={id} />;
}
