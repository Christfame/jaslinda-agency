# SEO / AEO / GEO — Jaslinda Agency

Owner and maintainer notes for the search-visibility pass: classic SEO
(Google/Bing), AEO (answer engines — featured snippets, voice, "People also
ask") and GEO (generative engines — AI assistants citing the site).

Current canonical base: **https://christfame.github.io/jaslinda-agency/**
The future custom domain **jaslinda.agency** is *not* canonical yet — see the
migration checklist below before pointing anything at it.

## Honesty rules (apply to every change in this area)

- Never invent contact details, location, social profiles, pricing figures,
  timelines, testimonials, ratings, results, team members or founding dates.
  If it is not supplied by the owner and visible on the site, it does not go
  in metadata, structured data, FAQs or `llms.txt`.
- Portfolio honesty: 7 real client projects, shown first; 15 labelled
  concepts/demonstrations/samples. Samples are never described as client work
  in any machine-readable surface.
- The enquiry form on `/contact/` currently **prepares** an enquiry summary
  for the visitor to copy/download/email themselves; online sending is not
  connected to an inbox yet. Copy must not promise inbox delivery or response
  times until that changes — and when it changes, update `lib/faq.ts`,
  `public/llms.txt` and the contact page in the same commit.

## What this pass covers

- Per-page metadata: unique titles/descriptions, canonical URLs, Open Graph /
  Twitter cards, all pointing at the current github.io base.
- Structured data (JSON-LD) that matches visible content only — e.g.
  organisation/website/service/breadcrumb markup, and `FAQPage` generated
  from the exact questions and answers rendered on the page
  (`components/seo/FaqSection.tsx` + `lib/faq.ts`, so the two cannot drift).
- Answer-first content: visible FAQ sections and short citable answer cards
  (`AnswerCards`) written so a search or AI engine can lift a correct answer
  in one block.
- `public/llms.txt`: an accurate entity summary for AI systems — citable
  facts, all 10 departments with absolute URLs, key pages, portfolio honesty,
  and the contact route.
- `sitemap.xml` / `robots.txt` generated from the content (see the subpath
  limitation below), internal linking between departments, services and work,
  and the usual performance/accessibility basics that affect ranking.

Realistic expectations: Google restricts FAQ *rich results* to a small set of
authoritative sites, so FAQ markup mainly helps answer/AI engines understand
the page — it is not a promise of a special Google listing. `llms.txt` is a
community convention, not a standard any engine guarantees to read. Both are
cheap, accurate and worth having; neither replaces good pages and real links.

## Known limitation: robots.txt on a github.io subpath

Crawlers only read `robots.txt` at the **root of the host** —
`https://christfame.github.io/robots.txt` — which belongs to GitHub, not to
this project. The `robots.txt` this site generates lives at
`https://christfame.github.io/jaslinda-agency/robots.txt`, so crawlers will
not treat it as authoritative for the site (its `Sitemap:` line included).
Until the custom domain lands, discovery relies on: submitting the sitemap
directly in Search Console / Bing Webmaster Tools (below), correct canonical
URLs on every page, and internal linking. The same subpath caveat applies to
`llms.txt` discoverability. Both become fully effective at the root of
jaslinda.agency after migration. Do not try to "fix" this by blocking paths
in page metadata as a substitute — `noindex` on real pages would do harm.

## Owner steps: Google Search Console

No credentials are shared with anyone for this — the owner signs in with
their own Google account and pastes back only the verification token/file
name if a code change is needed.

1. Go to <https://search.google.com/search-console> and sign in.
2. **Add property** → choose **URL prefix** (a Domain property needs DNS,
   which you don't control for github.io) → enter exactly
   `https://christfame.github.io/jaslinda-agency/` → Continue.
3. Verification: choose **HTML file** (download the `google….html` file and
   give it to whoever deploys the site, to place in `public/` so it is served
   at `https://christfame.github.io/jaslinda-agency/google….html`) or
   **HTML tag** (copy the `content="…"` token; it goes into the site metadata
   as the Google verification value). Deploy, then click **Verify**.
   Keep the file/tag in place permanently — removing it un-verifies the site.
4. Once verified: **Sitemaps** (left menu) → enter `sitemap.xml` → Submit.
   (Full URL: `https://christfame.github.io/jaslinda-agency/sitemap.xml`.)
5. Check **Pages** (indexing) after a few days for errors, and use
   **URL Inspection** on the homepage and one service page → "Test live URL"
   → **Request indexing** for the most important pages.
6. Repeat the sitemap submission whenever the base URL changes (see
   migration), not on every content edit — the sitemap regenerates itself.

## Owner steps: Bing Webmaster Tools

1. Go to <https://www.bing.com/webmasters> and sign in (Microsoft, Google or
   Facebook account).
2. Easiest path: **Import from Google Search Console** — authorise it and
   pick the `https://christfame.github.io/jaslinda-agency/` property; Bing
   copies verification and the sitemap. (Bing also feeds other AI/search
   surfaces, so this is worth the five minutes.)
3. Or add it manually: **Add a site** → enter
   `https://christfame.github.io/jaslinda-agency/` → verify with the XML file
   (place `BingSiteAuth.xml` in `public/`) or meta tag, same deploy-then-verify
   pattern as Google → then **Sitemaps** → submit
   `https://christfame.github.io/jaslinda-agency/sitemap.xml`.
4. Keep the verification file/tag in place permanently, as with Google.

## Custom domain migration checklist (jaslinda.agency)

Do these in order; don't announce the new domain until step 7 verifies.

1. **DNS** (at the registrar for jaslinda.agency): point the apex domain at
   the host. For GitHub Pages, add the A/AAAA records GitHub lists in its
   current "custom domain" documentation at setup time, plus a `CNAME`
   record for `www` → `christfame.github.io`. If the site moves to another
   host instead, use that host's records. Lower the TTL a day ahead if the
   registrar allows it.
2. **Host setting**: GitHub repo → Settings → Pages → Custom domain →
   `jaslinda.agency` → Save; wait for the DNS check to pass, then tick
   **Enforce HTTPS** once the certificate is issued. If publishing from a
   branch, make sure the `CNAME` file GitHub creates is committed and never
   deleted by a deploy. Decide apex vs `www` as the one canonical host and
   let the other redirect to it.
3. **Build configuration**: set `NEXT_PUBLIC_SITE_URL=https://jaslinda.agency`
   and clear `NEXT_PUBLIC_BASE_PATH` (empty — no more `/jaslinda-agency`
   subpath). Update `siteUrl` in `content/site.json` to match so fallbacks
   agree.
4. **Absolute URLs everywhere**: canonicals, Open Graph URLs, JSON-LD `@id` /
   `url` fields, `sitemap.xml`, `robots.txt` (now at the real root, so it
   finally counts) and every absolute URL in `public/llms.txt` must switch
   from `https://christfame.github.io/jaslinda-agency/…` to
   `https://jaslinda.agency/…`. Search the repo for `christfame.github.io`
   afterwards — the only remaining mentions should be historical notes like
   this file. Also rebuild the Ask Jas knowledge if it embeds site URLs.
5. **Redirects**: with a GitHub Pages custom domain, the old
   `christfame.github.io/jaslinda-agency/…` URLs redirect to the new domain
   automatically — verify a homepage, a department, a service and a project
   URL by hand. On any other host, add explicit 301 redirects for the old
   paths (at minimum `/jaslinda-agency/*` → `/*`). Never leave both versions
   serving 200s with different canonicals.
6. **Search Console / Bing**: add a new **Domain** property for
   `jaslinda.agency` in Search Console (verify with the DNS TXT record it
   gives you), submit `https://jaslinda.agency/sitemap.xml`, and use
   **Settings → Change of address** from the old property if the tool accepts
   the move (it requires both properties verified and working 301s; a
   subpath-to-domain move may not be eligible — if it refuses, the new
   property + sitemap + redirects still carry the migration, it just takes
   longer to consolidate). Add the new domain in Bing Webmaster Tools the
   same way and submit its sitemap. Keep the old properties for monitoring;
   don't delete them.
7. **Verify live**: homepage, `/services/`, one department, one service,
   `/work/`, `/contact/`, `/sitemap.xml`, `/robots.txt`, `/llms.txt` all load
   over HTTPS on the new domain; view-source shows new-domain canonicals; old
   github.io URLs 301 to the equivalents; enquiry form and Ask Jas still work.
8. **Update the outside world**: any profile/social/bio links, email
   signatures, proposals and directory listings that pointed at the github.io
   address. Update this doc and `llms.txt`'s "not yet canonical" note.

## Still needed from the owner (blocks fuller SEO/AEO)

- Real contact details to publish: email, phone/WhatsApp, location (even
  city/country level), opening hours — each unlocks matching structured data
  and local-search signals. Until supplied, they stay absent everywhere.
- A connected enquiry destination (form endpoint/inbox) so contact copy and
  FAQs can promise delivery honestly.
- Social profile URLs (Instagram/LinkedIn/TikTok/YouTube/Behance fields exist
  in `content/site.json` but are empty) for `sameAs` entity linking.
- Permissioned testimonials/reviews if any are ever to be shown (none are
  published now, so no review/rating markup exists — keep it that way until
  real, attributable ones are supplied).
- Pricing guidance if the owner ever wants published ranges (currently:
  quoted per project, no figures anywhere).
- Team names/bios/photos as they're confirmed, founding/legal-entity details,
  and an approved social-share (OG) image if the generated one isn't wanted.
- Analytics choice (e.g. GA4 measurement ID) if traffic reporting is wanted;
  Search Console + Bing alone already cover search performance.

## Maintenance checklist

- **When content changes**: department/service/project counts in
  `lib/faq.ts` and `public/llms.txt` (currently 10 departments, 245 services,
  7 client projects, 15 labelled non-client pieces) must be updated in the
  same commit as the content change. New client work replaces the counts,
  never silently joins the samples.
- **When the form/inbox connects**: update the "how do I start" FAQ,
  `llms.txt` contact wording and contact-page copy together.
- **Monthly**: Search Console → Pages (indexing errors), Performance (queries
  gaining/losing), and Bing equivalent; fix any 404s that have inbound links
  with redirects; spot-check that sitemap URLs return 200.
- **Quarterly**: ask 2–3 AI assistants "What is Jaslinda Agency?" / "Who
  offers <a service>?" and check the answers against `llms.txt` facts —
  correct the source pages, not the assistant. Re-read FAQs for anything that
  has stopped being true. Check Core Web Vitals in Search Console.
- **On any URL change**: add a 301 from the old URL, update internal links,
  `llms.txt` and this doc; never change a slug silently.
- Keep verification files/tags (Google/Bing) in place through every deploy.
