"use client";

import { useEffect } from "react";

/**
 * Opens the <details> that a link's #anchor points at or into, then scrolls to the anchor: a closed group's topics
 * have no place on the page to scroll to. Runs on arrival, when the hash changes, and when a link to the hash
 * already in the address bar is used again.
 */
export function OpenOnHash() {
  useEffect(() => {
    const open = (hash: string) => {
      const target = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      const details = target?.closest("details") ?? target?.querySelector("details");
      if (!target || !details || details.open) return;
      details.open = true;
      target.scrollIntoView();
    };
    const onHash = () => open(location.hash);
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      if (link && link.hash === location.hash) open(link.hash);
    };
    // A frame later on arrival, after the router's own scroll.
    const frame = requestAnimationFrame(onHash);
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
