import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbSchema, type Crumb } from "@/lib/seo";

/** Visible breadcrumb trail + matching BreadcrumbList schema. */
export default function Breadcrumbs({ crumbs, className = "" }: { crumbs: Crumb[]; className?: string }) {
  const all: Crumb[] = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb" className={`mono flex flex-wrap items-center gap-2 border-b border-current/15 pb-3 opacity-80 ${className}`}>
        {all.map((c, i) => (
          <span key={c.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden className="font-bold text-vermilion">/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page">{c.name}</span>
            ) : (
              <Link href={c.path} className="ulink">{c.name}</Link>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
