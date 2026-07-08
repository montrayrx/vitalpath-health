# Liv 1 Healthcare — Production SEO Site (Next.js App Router)

Texas-first cash-pay telehealth care-coordination website. Real crawlable routes,
per-page SEO metadata, generated sitemap.xml/robots.txt, and JSON-LD structured data.

Domain: https://liv1healthcare.com · Reviewer: Monty McMinn, PharmD

## Run it
```bash
npm install
cp .env.example .env.local   # NEXT_PUBLIC_SITE_URL=https://liv1healthcare.com
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build (all SEO pages prerendered)
```
Note: `next/font/google` downloads fonts at build time, so builds need internet access.

## Structure
- `lib/content.js` — all copy, articles, service pages, tokens, route map.
  Articles support optional `sources: [{ label, url }]` — the Sources card
  renders only when present.
- `components/` — shared UI (server-safe) + client widgets (quiz, nav, dashboards)
- `app/` — one folder per route; `[slug]` routes statically generate from content

## Deploy (Vercel)
1. Commit and push to GitHub; let Vercel redeploy (or trigger manually).
2. In Vercel, set `NEXT_PUBLIC_SITE_URL=https://liv1healthcare.com`
   (drives canonicals, Open Graph, sitemap.xml, robots.txt, JSON-LD).
3. Check: homepage, /schedule, /texas, /education, /sitemap.xml, /robots.txt.
4. Search the live site and codebase for any remaining old-brand references.
5. **Replace the Calendly placeholder** in `components/schedule-widget.jsx`
   with the real scheduling link before sending public traffic.

## Before public launch
- [ ] Real scheduling link connected (see above)
- [ ] Replace MedicalBusiness placeholders: NAP, logo, sameAs profiles
- [ ] Wire article `dateModified` to real content dates
- [ ] Add per-article `sources` citations
- [ ] Add OG image(s) (`opengraph-image` per route or a default in layout)
- [ ] Verify in Google Search Console; submit sitemap.xml
- [ ] Legal pages are `noindex` placeholders — replace with counsel-approved documents
- [ ] Intake, eligibility, and dashboard flows are still front-end demos with no
      backend or HIPAA-ready storage. Their "not stored / demo data" notices were
      intentionally KEPT — do not remove them until real, secure systems are
      connected, and do not route public traffic to those flows before then.
- [ ] Healthcare counsel review: telehealth, advertising, pharmacy routing,
      fee-splitting, privacy, and compounding language
