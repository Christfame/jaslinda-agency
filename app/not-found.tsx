import Link from "next/link";
export default function NotFound() {
  return (
    <section className="env-ink grid min-h-[80vh] place-items-center pt-[var(--header-h)] text-center">
      <div className="wrap">
        <p className="display fs-mega text-vermilion">404</p>
        <p className="serif-i fs-m mt-4">This page has wandered off.</p>
        <div className="mt-10 flex justify-center gap-3"><Link href="/" className="btn btn-solid">Back home</Link><Link href="/services" className="btn btn-ghost">Browse services</Link></div>
      </div>
    </section>
  );
}
