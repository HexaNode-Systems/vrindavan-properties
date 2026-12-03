import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { BUSINESS_CONTACT } from "@/data/siteContent";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="flex flex-1 items-center justify-center bg-surface px-4 py-24 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-xl rounded-md border border-navy/12 bg-white p-8 text-center shadow-sm sm:p-12">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            404 &middot; Page Not Found
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            We Could Not Find That Page
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            The link you followed may have moved or is no longer available.
            Explore our Vrindavan &amp; Braj property guides or contact us
            directly for assistance.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-sm bg-navy px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-navy-dark"
            >
              Back to Home
            </Link>
            <Link
              href="/properties"
              className="inline-flex items-center justify-center rounded-sm border border-navy/20 bg-surface px-6 py-3 text-xs font-semibold tracking-wider text-navy uppercase transition-colors hover:border-gold"
            >
              Explore Properties
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-sm border border-navy/20 bg-surface px-6 py-3 text-xs font-semibold tracking-wider text-navy uppercase transition-colors hover:border-gold"
            >
              Read Property Blog
            </Link>
          </div>

          <p className="mt-6 text-xs text-muted">
            Direct Phone:{" "}
            <a
              href={BUSINESS_CONTACT.phoneHref}
              className="font-semibold text-navy underline decoration-gold underline-offset-4"
            >
              {BUSINESS_CONTACT.phoneDisplay}
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
