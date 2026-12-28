import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/** Native scrolling: short compositor transitions for content, real media and the common footer.
 * No global scroll-jacking; reduced motion and unsupported browsers retain readable content.
 */
export function VXScrollMotion({ withinPage = false }: { withinPage?: boolean }) {
  const pathname = useRouterState({ select: state => state.location.pathname });
  useEffect(() => {
    // Run these pages' motion from inside their lazy boundary after hydration,
    // not from the parent layout while their server-rendered HTML is still pending.
    if (!withinPage && (pathname === "/" || pathname === "/insights" || pathname.startsWith("/insights/"))) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let observer: IntersectionObserver | undefined;
    let imageObserver: IntersectionObserver | undefined;
    let targets: HTMLElement[] = [];
    let photos: HTMLElement[] = [];
    const frame = requestAnimationFrame(() => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main section:not([data-vx-cinematic]), footer, body > div [data-vx-partners]"));
      const unique = new Set<HTMLElement>();
      sections.forEach(section => {
        if (section.closest("[data-vx-cinematic]") || section.parentElement?.closest("section")) return;
        const children = Array.from(section.children).filter((el): el is HTMLElement =>
          el instanceof HTMLElement && !el.matches("[aria-hidden], script, style") && !el.classList.contains("absolute") && !el.classList.contains("vx-watermark"));
        const elements = children.flatMap(child => {
          // Break up a long single editorial container instead of moving everything together.
          const inner = Array.from(child.children).filter((el): el is HTMLElement => el instanceof HTMLElement &&
            !el.matches("[aria-hidden], script, style") && !el.classList.contains("absolute"));
          return inner.length > 1 && child.offsetHeight > window.innerHeight * .72 ? inner : [child];
        });
        (elements.length ? elements : [section]).forEach(el => unique.add(el));
      });
      targets = [...unique];
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          if (entry.isIntersecting) element.dataset['vxReveal'] = "visible";
          else if (entry.boundingClientRect.top > window.innerHeight + 25) element.dataset['vxReveal'] = "waiting";
        }
      }, { rootMargin:"0px 0px 15px 0px", threshold: .035 });
      for (const el of targets) {
        if (el.getBoundingClientRect().top > window.innerHeight + 30) el.dataset['vxReveal'] = "waiting";
        else el.dataset['vxReveal'] = "visible";
        observer.observe(el);
      }
      // Only animate large photos inside clipping frames; logos and small UI stay fixed.
      photos = Array.from(document.querySelectorAll<HTMLElement>("main img")).filter(img => {
        if (img.closest("[data-vx-cinematic], .voices-hero, [role='dialog']")) return false;
        const rect=img.getBoundingClientRect();
        const parent=img.parentElement;
        return rect.width >= 250 && rect.height >= 155 && !!parent &&
          ["hidden","clip"].includes(window.getComputedStyle(parent).overflow);
      });
      imageObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => { (entry.target as HTMLElement).dataset['vxImageMotion'] = entry.isIntersecting ? "visible" : "waiting"; });
      }, { threshold:.12 });
      photos.forEach(img => { img.dataset['vxImageMotion'] = "waiting"; imageObserver?.observe(img); });
    });
    return () => {
      cancelAnimationFrame(frame); observer?.disconnect(); imageObserver?.disconnect();
      targets.forEach(el => delete el.dataset['vxReveal']); photos.forEach(el => delete el.dataset['vxImageMotion']);
    };
  }, [pathname, withinPage]);
  return null;
}
