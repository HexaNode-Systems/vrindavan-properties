"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Route-aware scroll manager for Next.js App Router (with cacheComponents/Activity).
 * - Resets scroll to (0, 0) on genuine forward route changes without a hash.
 * - Preserves browser back/forward scroll restoration (popstate).
 * - Preserves intentional same-page and cross-page #hash anchor scrolling.
 * - Smoothly scrolls to top when clicking a same-route non-hash link (e.g. Home while on /).
 */
export function ScrollManager() {
  const pathname = usePathname();
  const prevPathnameRef = useRef<string | null>(null);
  const isPopStateRef = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isPopStateRef.current = true;
    };

    const onDocumentClickCapture = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a[href]");
      if (!anchor) return;

      // Any explicit link click is a forward navigation, not popstate
      isPopStateRef.current = false;

      if (
        anchor.getAttribute("target") === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("tel:") || rawHref.startsWith("mailto:")) {
        return;
      }

      let resolvedUrl: URL;
      try {
        resolvedUrl = new URL(rawHref, window.location.origin);
      } catch {
        return;
      }

      if (resolvedUrl.origin !== window.location.origin) {
        return;
      }

      // If clicking a link to the exact current pathname without a hash (e.g. Home/Logo while already on /),
      // smoothly scroll back to the top of the page.
      if (resolvedUrl.pathname === window.location.pathname && !resolvedUrl.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      }
    };

    window.addEventListener("popstate", onPopState);
    document.addEventListener("click", onDocumentClickCapture, true);
    return () => {
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("click", onDocumentClickCapture, true);
    };
  }, []);

  useLayoutEffect(() => {
    if (prevPathnameRef.current === null) {
      prevPathnameRef.current = pathname;
      return;
    }

    if (prevPathnameRef.current === pathname) {
      return;
    }

    prevPathnameRef.current = pathname;

    if (isPopStateRef.current) {
      isPopStateRef.current = false;
      return;
    }

    const hash = window.location.hash;
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const rafId = window.requestAnimationFrame(() => {
      if (!window.location.hash && window.scrollY !== 0) {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  return null;
}
