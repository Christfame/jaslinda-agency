import type { NextConfig } from "next";

/**
 * Two ways to publish:
 *  • Server hosting (Vercel / Netlify): `npm run build` — forms are sent by the /api routes.
 *  • Static hosting (GitHub Pages, any web host): `npm run build:static` — writes plain
 *    files to /out. Forms then post to the form service set in content/site.json.
 */
const isStatic = process.env.STATIC_EXPORT === "1";
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

const nextConfig: NextConfig = isStatic
  ? {
      reactStrictMode: true,
      compress: true,
      poweredByHeader: false,
      output: "export",
      trailingSlash: true,
      basePath: basePath || undefined,
      images: { unoptimized: true },
      env: { NEXT_PUBLIC_STATIC_EXPORT: "1", NEXT_PUBLIC_BASE_PATH: basePath },
    }
  : {
      reactStrictMode: true,
      compress: true,
      poweredByHeader: false,
      images: { formats: ["image/avif", "image/webp"] },
      async rewrites() {
        return [{ source: "/admin", destination: "/admin/index.html" }];
      },
      async headers() {
        return [
          {
            source: "/(.*)",
            headers: [
              { key: "X-Content-Type-Options", value: "nosniff" },
              { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
              { key: "X-Frame-Options", value: "SAMEORIGIN" },
            ],
          },
        ];
      },
    };

export default nextConfig;
