import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import MotionProvider from "@/components/motion/MotionProvider";
import Cursor from "@/components/motion/Cursor";
import Loader from "@/components/motion/Loader";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsApp from "@/components/layout/WhatsApp";
import VoiceGuide from "@/components/guide/VoiceGuide";
import { getDepartments, getSite } from "@/lib/content";
import { asset } from "@/lib/base";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, organizationSchema, websiteSchema } from "@/lib/seo";

// Two site fonts (bundled, SIL Open Font License), both preloaded:
// Archivo for body/UI/logo/buttons, Instrument Serif for display
// headlines only. JetBrains Mono stays sample/demo-internal and is
// not preloaded, so normal pages never download it.
const archivo = localFont({ src: "./fonts/archivo.woff2", weight: "100 900", variable: "--font-archivo", display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }] });
const instrument = localFont({ src: [{ path: "./fonts/instrument-serif.woff2", weight: "400", style: "normal" }, { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" }], variable: "--font-instrument", display: "swap", preload: true });
const mono = localFont({ src: "./fonts/jetbrains-mono.woff2", weight: "400 500", variable: "--font-jetbrains", display: "swap", preload: false });

const site = getSite();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name} — Websites, AI Automation, Video, Branding & SEO`, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: `${SITE_URL}/` }],
  creator: site.name,
  publisher: site.name,
  category: "Creative technology studio",
  openGraph: { type: "website", siteName: site.name, locale: "en_GB", url: `${SITE_URL}/`, title: site.name, description: site.description, images: [{ url: `${SITE_URL}/uploads/video/welcome.jpg`, alt: `${site.name} — creative technology studio` }] },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: [`${SITE_URL}/uploads/video/welcome.jpg`] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: { icon: asset("/favicon.svg"), shortcut: asset("/favicon.svg"), apple: asset("/favicon.svg") },
  manifest: asset("/manifest.webmanifest"),
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#EEF2F4", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const departments = getDepartments();
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd data={[organizationSchema(site), websiteSchema(site.description)]} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-navy focus:px-5 focus:py-2.5 focus:font-semibold focus:text-mist">Skip to content</a>
        <MotionProvider>
          <Loader />
          <Header
            departments={departments.map((d) => ({ slug: d.slug, number: d.number, shortName: d.shortName, accent: d.theme.accent === "#0D0C0A" || d.theme.accent === "#F2471B" ? "#2451E6" : d.theme.accent }))}
            socials={site.socials}
            email={site.contact.email}
          />
          <main id="main">{children}</main>
          <Footer site={site} departments={departments} />
          <VoiceGuide />
          <WhatsApp number={site.contact.whatsapp} message={site.contact.whatsappMessage} />
          <Cursor />
        </MotionProvider>
        {plausible && <Script defer data-domain={plausible} src="https://plausible.io/js/script.js" strategy="afterInteractive" />}
        {ga && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
