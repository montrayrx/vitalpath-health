import { SERVICE_PAGES } from "@/lib/content";
import ServiceBody from "@/components/service-body";

const d = SERVICE_PAGES.texas;
export const metadata = {
  title: { absolute: `${d.seoTitle} | Liv 1 Healthcare` },
  description: d.meta,
  alternates: { canonical: "/texas" },
  openGraph: { title: d.seoTitle, description: d.meta, url: "/texas" },
};

export default function TexasPage() {
  return <ServiceBody id="texas" />;
}
