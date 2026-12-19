# Jaslinda Agency — website

A multi-page creative-technology agency site: cinematic welcome film, ten department landing pages, 245 individual service pages, a filterable portfolio with case studies, a working AI lab, team directory, journal, and a real project-enquiry system — all driven by editable content files and a visual CMS.

**Creative thinking. Digital execution. Endless possibilities.**

---

## Contents

1. [Quick start](#quick-start)
2. [What's real, what's placeholder](#whats-real-whats-placeholder)
3. [Things you need to supply or configure](#things-you-need-to-supply-or-configure)
4. [Content management (CMS)](#content-management-cms)
5. [Replacing the welcome video](#replacing-the-welcome-video)
6. [Adding your real websites to the portfolio](#adding-your-real-websites-to-the-portfolio)
7. [Enquiry form & integrations](#enquiry-form--integrations)
8. [Deploying](#deploying)
9. [Architecture](#architecture)
10. [Design system](#design-system)
11. [Accessibility & performance](#accessibility--performance)

---

## Quick start

Requires Node.js 20+.

```bash
npm install
cp .env.example .env.local   # then fill in what you have
npm run dev                  # http://localhost:3000
```

Production build: `npm run build && npm start`. Type-check: `npm run typecheck`.

---

## What's real, what's placeholder

Built to the brief's authenticity rules — nothing invented is presented as fact.

| Area | Status |
|---|---|
| Site structure, design, animation, navigation, all pages | ✅ Complete |
| 10 departments / 245 service pages | ✅ Complete, from `content/departments/*.json` |
| Interactive demos (chatbot, automation workflow, AI UGC planner, YouTube pipeline, email preview, book formatter, listing before/after, responsive preview) | ✅ Working in the browser. Labelled as demos. The chatbot does keyword retrieval over the real service catalogue; it is **not** connected to an AI model (see below to add one). |
| Enquiry form, newsletter | ✅ Working — **once a destination is configured** (see below). Until then they show an honest "not connected yet" message instead of pretending to send. |
| Welcome video | ⏳ **Placeholder.** A real-time, code-rendered 8-scene film plays and is labelled "Placeholder film · final video pending". Upload the real film in the CMS and it swaps in automatically. |
| Portfolio | ⏳ 15 **concept projects, demonstrations and samples**, each labelled as such, with a disclaimer that they are not client work. Your real client websites are added via the intake script below. |
| Team | ⏳ No names, photos or bios were invented. The team page shows the ten specialist disciplines with "profiles coming soon" until real profiles are published in the CMS. |
| Journal | ✅ 5 original, genuinely useful articles, credited to "Jaslinda Editorial". |
| Contact details & social links | ⏳ Empty in `content/site.json` — anything left blank is hidden. |
| Statistics on the homepage | Only factual counts (10 departments, 245 services). No client numbers, results or awards are claimed anywhere. |

---

## Things you need to supply or configure

1. **Your website URLs** for the portfolio → run the intake script (below), then send them over or write the descriptions in the CMS.
2. **The welcome film** (MP4/WebM, ideally a desktop cut ≤ 15 MB and an optional vertical mobile cut) + a poster image.
3. **Team profiles**: name, role, department, photo, bio, specialisations, skills.
4. **Contact details & socials**: email, phone, WhatsApp number (enables the floating WhatsApp button), location, social URLs.
5. **An enquiry destination**: a Resend API key + inbox address, and/or a webhook URL.
6. **A GitHub repository + hosting.** GitHub Pages is free and already set up (see [Deploying](#deploying)); Vercel or Netlify is also supported. The repository is also what the CMS saves edits to.
7. *(Optional)* Analytics ID, Mailchimp audience, an LLM API key if you want the chatbot to use a real model.

---

## Content management (CMS)

All content lives in plain files under `content/` — nothing editorial is hard-coded in components:

```
content/
  site.json              homepage hero & video, intro, approach steps, CTA, contact, socials, form options
  categories.json        portfolio categories
  departments/*.json     one file per department, including its services and service-page detail
  projects/*.json        portfolio projects (client, concept, demonstration, sample)
  team/*.json            team members (files starting with "_" are ignored; set "published": true to show)
  journal/*.md           articles (Markdown with front-matter)
public/uploads/          images, videos and files uploaded through the CMS
```

### The admin panel — `/admin`

[Decap CMS](https://decapcms.org) (open source, free) provides a visual editor at `https://your-domain/admin`. Administrators can add/edit services and departments, add portfolio projects with images and video, manage team profiles, publish articles, change homepage copy, replace the welcome video, update contact details and social links, and add portfolio categories.

**How saving works:** every save is committed to your GitHub repository and the host redeploys automatically — changes are live in roughly 1–2 minutes. Editors never touch code or run a build themselves. (If you later need instant, no-redeploy publishing, the same `content/` model can be moved to a hosted CMS such as Sanity or Payload; the components wouldn't change.)

**One-time setup:**

1. Push this project to a GitHub repository.
2. In `public/admin/config.yml` set `backend.repo` to `your-user/your-repo`.
3. Choose an authentication route:
   - **Netlify hosting (simplest):** change the backend to `name: git-gateway`, enable *Identity* and *Git Gateway* in Netlify, and invite editors by email.
   - **Vercel or elsewhere:** create a GitHub OAuth App and deploy a small Decap-compatible OAuth provider (several open-source ones run free on Cloudflare Workers or Vercel — see the Decap docs on *External OAuth clients*), then set `backend.base_url` to it. Editors sign in with their GitHub accounts (they need write access to the repo).
4. **Local editing without login:** run `npx decap-server` in one terminal and `npm run dev` in another, then open `http://localhost:3000/admin`.

---

## Replacing the welcome video

In the CMS: **Site settings → Homepage, contact & socials → Homepage hero & welcome video**. Upload:

- **Video (desktop)** — landscape MP4 (H.264) or WebM, 1920×1080, 20–60 s, ≤ 15 MB ideally.
- **Video (mobile)** — optional vertical 1080×1920 cut, served to phones automatically.
- **Poster image** — shown while the video loads.
- Tick **Video has a soundtrack** if it has audio (enables the unmute button).

The hero then plays the real film with play/pause, mute/unmute, a scrub bar, "skip film", responsive sources and a poster. It starts muted (browsers block autoplay with sound). Leave the video empty to return to the placeholder film. For large files, host the video on a CDN (Cloudflare Stream, Mux, Bunny) and paste the URL instead of uploading.

---

## Adding your real websites to the portfolio

```bash
npm i -D playwright && npx playwright install chromium    # first time only
# list your URLs one per line in scripts/sites.txt, then:
npm run capture
# or pass them directly:
npm run capture -- https://site-one.com https://site-two.com
```

For each site the script visits it, dismisses common cookie banners, captures **desktop, mobile and full-page screenshots** into `public/uploads/work/`, detects the platform (Shopify, WordPress, Wix, Webflow, Squarespace…), and scaffolds `content/projects/<domain>.json` as a **client project** linked to the live URL.

The scaffold deliberately has `TODO` description fields and `featured: false`: someone who has actually reviewed the site writes the summary, objective, creative decisions and deliverables (in the CMS or the JSON), then sets it to featured. Client projects automatically sort to the front of the portfolio and get a distinct "Client project" badge. **Results** are only displayed for client projects, and should only ever contain verified outcomes.

---

## Enquiry form & integrations

`/contact` collects name, email, company, **multiple services/departments** (pre-filled when arriving from a service or department page), description, budget, timeline and an optional attachment (PDF, image, DOC/DOCX, TXT, ZIP; ≤ 5 MB). It validates on both client and server, includes a honeypot and a per-IP rate limit, and shows clear confirmation and error states.

Delivery (`app/api/enquiry/route.ts`) — configure one or both:

| Destination | Variables | Notes |
|---|---|---|
| Email via [Resend](https://resend.com) | `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` | Formatted email with the attachment; reply-to is the visitor. Verify your sending domain in Resend. |
| Webhook | `ENQUIRY_WEBHOOK_URL` | JSON POST (attachment as base64). Point it at Make.com / Zapier / n8n to also log to a sheet, CRM or Slack. |

If neither is set the API returns 503 and the form tells the visitor online enquiries aren't connected yet — it never fakes success.

| Integration | How |
|---|---|
| **WhatsApp** | Set `contact.whatsapp` in the CMS → floating button + contact-page link with a pre-filled message. |
| **Newsletter** | `MAILCHIMP_API_KEY` + `MAILCHIMP_AUDIENCE_ID` (double opt-in), or `NEWSLETTER_WEBHOOK_URL` (e.g. Klaviyo via Zapier). |
| **Analytics** | `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` or `NEXT_PUBLIC_GA_ID`. Vercel Speed Insights can be enabled in the Vercel dashboard for performance monitoring. |
| **AI assistant** | Jas: see "AI assistant (Jas)" below. |
| **Rate limiting** | The built-in limiter is per server instance. For strict limits on serverless hosting, add Upstash Redis. |

---

## AI assistant (Jas)

**Jas** (`components/guide/VoiceGuide.tsx`) pops up once per visit: on the home page when the welcome film ends, elsewhere after about 15 seconds. The "Ask Jas" button stays at the bottom left. It works in two modes.

### 1. AI mode: real assistant (after the one-time setup below)
- **Consultation:** Jas asks about the visitor's business and problem, one question at a time. It then recommends the right services and explains what they involve.
- **Answers questions:** it uses the site's own content: 10 departments, 245 services, process and portfolio. The knowledge is rebuilt from `content/` on every deploy, so edits made in `/admin` reach Jas automatically.
- **Never invents details:** it doesn't make up prices, guarantees, clients or contact details. When something isn't on the site, it says the team will confirm.
- **Any language:** visitors can type or speak in any language (English with any accent, Yorùbá, Igbo, Hausa, Spanish, French, Arabic, Chinese…). Jas replies in that language.
- **Translates the page:** the website is translated into the visitor's language automatically when their browser is set to another language, when they pick one in Jas's 🌐 menu, or when they start talking in one. A "Show English" pill switches it back. Translations are cached in the visitor's browser.
- **Navigates:** it opens the right pages. When the visitor wants a quote, Jas collects their name, email and the need, then opens the project form already filled in. The visitor checks it and presses send.
- **Voice:**
  - The English greeting uses the same Kokoro voice as the welcome film. Live replies use the best voice installed on the visitor's device for that language.
  - If a device has no voice for a language (common for Yorùbá), Jas says so and replies in text.
  - *Hands-free conversation* (a checkbox) makes Jas listen again after each spoken reply.
- **Listening:** this uses the browser's speech recognition (Chrome, Edge, Safari) in the language picked in 🌐; Jas switches automatically once it detects the language.
  - Accents are handled by choosing the matching variant (UK, Nigeria, India, etc.).
  - Some browsers can't listen in some languages (often Yorùbá, Igbo and Hausa). Jas then asks the visitor to type, and it understands typed text in any language.
  - For guaranteed speech recognition in every language, a speech-to-text service can be added to the worker later; it needs its own API key.

**How it's built:** `worker/` is a Cloudflare Worker that calls Anthropic's Claude API (model `claude-opus-5-5`). The API key stays secret on the server and is never in the website. Only the origins listed in `worker/wrangler.toml` (`ALLOWED_ORIGINS`) can use it, and each visitor is limited to 30 requests a minute. Every message costs a small amount of API usage. Set a monthly spend limit in the Anthropic Console.

**One-time setup:**
1. **Anthropic API key:** create one at console.anthropic.com → API keys, and set a spend limit.
2. **Cloudflare (free plan is fine):**
   - Create an account.
   - Create an API token with the "Edit Cloudflare Workers" template.
   - Copy your Account ID from the dashboard sidebar.
3. **GitHub secrets:** in the repository, go to **Settings → Secrets and variables → Actions → Secrets** and add `ANTHROPIC_API_KEY`, `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
4. **Deploy Jas:** go to **Actions → Deploy AI assistant → Run workflow**. The log prints the worker URL, for example `https://jaslinda-jas.<your-subdomain>.workers.dev`.
5. **Connect the website:** under **Variables**, add `JAS_ENDPOINT` = that URL. Then go to **Actions → Publish website → Run workflow**.
6. **Custom domain:** if you add one, put it in `ALLOWED_ORIGINS` in `worker/wrangler.toml`.

### 2. Scripted mode (until the setup is done)
- Jas greets visitors, matches keywords to the right department and opens it.
- It cannot hold a conversation.
- Page translation only works where the browser has a built-in translator (recent Chrome); otherwise visitors can use their browser's own "Translate" option.

## Media sources

- Department loops (`public/media/dept/`), intro images (`public/media/intro/`) and the sample films use **licensed Mixkit stock footage** (free licence, commercial use).
- The laptop and phone screens in those clips are green-screen shots. They show your real client sites or the agency's own working sample sites.
- Sample-film brands (Lumen Drop, Maré, Casa Lumen, Ember & Oak, Fieldnote, Tidewater, Harbor Estates) are fictional. Their voice-overs are AI (Kokoro). They are *not* AI-generated footage.
- The generator scripts are in `scripts/samples/`.

## Deploying

There are two ways to publish. Both give you a real public website.

### Option A: GitHub Pages (free; only a GitHub account needed)

The repository includes `.github/workflows/deploy.yml`, which builds and publishes the site every time `main` changes. That includes every save made in the `/admin` editor.

1. Put this project in a GitHub repository (e.g. `jaslinda-agency`).
2. In the repository, open **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab and run **Publish website**, or push any change. After 2–4 minutes the site is live at `https://<your-user>.github.io/jaslinda-agency/`.
4. **Your own domain** (e.g. `jaslinda.agency`): add it under **Settings → Pages → Custom domain**, then create the DNS records GitHub shows you at your domain registrar. The site automatically moves from `/jaslinda-agency/` to the root of your domain.

GitHub Pages only serves files, so it can't run the `/api` routes. On this option:

- **Enquiry form:** create a form at a form service, for example [Formspree](https://formspree.io), Getform or Basin. Paste its form URL into `content/site.json → forms.enquiryEndpoint`, or set it in `/admin → Site settings`. The form sends every field plus the attachment; whether attachments are kept depends on that service's plan. Until you set it, the form opens the visitor's email app with their brief filled in, addressed to `contact.email`. If no email is set either, it tells visitors enquiries aren't connected yet.
- **Newsletter:** paste a form-service or Mailchimp-compatible URL into `forms.newsletterEndpoint`. The sign-up box stays hidden until one is set.
- **Content editor (`/admin`):** the workflow points the editor at your repository automatically. Logging in with GitHub, however, needs a small OAuth helper (see "Content management"). Without the helper you can still edit everything in GitHub's web editor: open a file in `content/`, click the pencil, then commit. The site republishes itself.
- **Analytics:** add repository variables `PLAUSIBLE_DOMAIN` or `GA_ID` under **Settings → Secrets and variables → Actions → Variables**.

To build the static version yourself, run `npm run build:static`. The `out/` folder then works on any web host, including cPanel and shared hosting, if you upload it to the root of the domain.

### Option B: Vercel or Netlify (server features built in)

**Vercel:** import the GitHub repo. The framework is detected automatically. Add the environment variables from `.env.example`, then deploy. Add your domain under *Settings → Domains* and set `NEXT_PUBLIC_SITE_URL`. The `/api` routes deliver enquiries through Resend or your webhook, and no form service is needed. Leave `forms.*` in `site.json` empty.

**Netlify:** works the same way with the Next.js runtime. Switch the CMS backend to `git-gateway` for the simplest editor login.

The site is statically generated (≈ 290 pages). Server hosting adds two routes, `/api/enquiry` and `/api/newsletter`. `sitemap.xml` and `robots.txt` are generated automatically. Fonts are bundled in `app/fonts`, so builds never need to download anything.

---

## Architecture

- **Next.js 15 (App Router) + React 19 + TypeScript**, statically generated from `content/`.
- **Tailwind CSS v4** with design tokens in `app/globals.css`.
- **GSAP + ScrollTrigger** for scroll storytelling (split-text reveals, clip-path image reveals, parallax, pinned horizontal showcase, sticky process timeline), **Lenis** for smooth scrolling.
- **Three.js** (lazy-loaded) for the interactive shader "orb" on the homepage and AI lab — pauses off-screen.
- Canvas 2D for the placeholder welcome film.

```
app/                         routes (home, about, services/[department]/[service], work/[slug],
                             ai-innovation, team/[slug], journal/[slug], contact, api/*)
components/motion/           MotionProvider (smooth scroll, reveals, page transitions), Cursor, Magnetic, Loader
components/layout/           Header + full-screen menu, Footer, Newsletter, WhatsApp
components/home/             HeroFilm (+ filmScenes), DepartmentIndex, HorizontalWork, Approach
components/art/              Motif (generative department artwork), ProjectArt (art-directed project visuals)
components/demos/            the eight interactive demos
components/ui/               cards, grids, search, enquiry form, Orb, CTA
lib/                         content loaders, types, delivery (email/webhook), motion helpers
public/admin/                Decap CMS
scripts/capture-sites.mjs    portfolio intake
```

**Animation conventions** (usable on any element, no extra code):
`data-split` (word-by-word rise on scroll; `data-split="load"` on page load), `data-reveal="fade"`, `data-reveal="clip"` (image unmask), `data-parallax="12"`, `data-stagger` (children cascade in), `data-cursor="Label"` (custom cursor label).

---

## Design system

- **Environments:** *Ink* `#0D0C0A` and *Paper* `#EFE9DF` — the site alternates between night and day sections.
- **Brand signal:** *Vermilion* `#F2471B`. *Cobalt* `#2B3BFF` is reserved for rare technology accents.
- **Departments** each carry their own sub-palette (bg / fg / accent) and generative motif, editable in the CMS — e.g. AI uses deep navy + signal mint, Travel uses lagoon + sand, Publishing uses paper + oxblood.
- **Type:** Archivo (variable width axis — expanded for display, condensed for marquees), Instrument Serif (editorial italics), JetBrains Mono (labels).

---

## Accessibility & performance

- `prefers-reduced-motion` disables smooth scroll, the loader, page curtains and scroll animation; content appears immediately and the film starts paused.
- Keyboard-navigable menu (Escape closes), skip link, visible focus states, ARIA on filters, tabs, sliders and live regions.
- The custom cursor only activates on fine pointers; magnetic effects are desktop-only; touch gets native swipe rails and expandable rows instead of hover previews.
- Static generation, self-hosted fonts via `next/font`, Three.js code-split and lazy-loaded, canvases and WebGL pause when off-screen, lazy-loaded images. Homepage first-load JS ≈ 180 kB.
