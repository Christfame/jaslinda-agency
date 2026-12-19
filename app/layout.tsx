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

// Fonts are bundled in app/fonts (Archivo, Instrument Serif, JetBrains Mono — all SIL Open Font
// License) so builds never depend on downloading them.
const archivo = localFont({ src: "./fonts/archivo.woff2", weight: "100 900", variable: "--font-archivo", display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }] });
const instrument = localFont({ src: [{ path: "./fonts/instrument-serif.woff2", weight: "400", style: "normal" }, { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" }], variable: "--font-instrument", display: "swap" });
const mono = localFont({ src: "./fonts/jetbrains-mono.woff2", weight: "400 500", variable: "--font-jetbrains", display: "swap" });

const site = getSite();

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || site.siteUrl),
  title: { default: `${site.name} — Creative technology studio`, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true },
  icons: { icon: asset("/favicon.svg") },
};

export const viewport: Viewport = { themeColor: "#0d0c0a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const departments = getDepartments();
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ProfessionalService", name: site.name, description: site.description, url: site.siteUrl, slogan: site.motto }) }}
        />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-paper focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
        <MotionProvider>
          <Loader />
          <Header
            departments={departments.map((d) => ({ slug: d.slug, number: d.number, shortName: d.shortName, accent: d.theme.accent === "#0D0C0A" ? "#F2471B" : d.theme.accent }))}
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
