import { Eyebrow, H1, Sub, Section, LinkBtn } from "@/components/ui";

export default function NotFound() {
  return (
    <Section style={{ maxWidth: 640, textAlign: "center" }}>
      <Eyebrow>404</Eyebrow>
      <H1 style={{ fontSize: "clamp(28px,4vw,40px)" }}>Page not found</H1>
      <Sub style={{ margin: "14px auto 0" }}>The page you&apos;re looking for doesn&apos;t exist or has moved.</Sub>
      <div style={{ marginTop: 22, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <LinkBtn href="/" kind="accent">Go home</LinkBtn>
        <LinkBtn href="/education" kind="ghost">Browse education</LinkBtn>
      </div>
    </Section>
  );
}
