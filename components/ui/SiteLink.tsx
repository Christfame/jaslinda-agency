import Link from "next/link";
import type { ComponentProps } from "react";
import { asset } from "@/lib/base";

/** The heating-company page is a finished static file (public/heating), not a Next route. */
export const HEATING_PATH = "/heating/";

/** Like next/link, but opens standalone static pages with a normal full page load. */
export default function SiteLink({ href, children, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  if (href.startsWith(HEATING_PATH)) {
    const { prefetch: _p, replace: _r, scroll: _s, shallow: _sh, ...a } = rest as Record<string, unknown>;
    return <a href={asset(href)} {...(a as ComponentProps<"a">)}>{children}</a>;
  }
  return <Link href={href} {...rest}>{children}</Link>;
}
