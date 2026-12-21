import { useEffect, useState, type RefObject } from "react";

export const NARROW_QUERY = "(max-width: 719px)";

export function useNarrowViewport(): boolean {
  const [narrow, setNarrow] = useState(() => window.matchMedia(NARROW_QUERY).matches);

  useEffect(() => {
    const media = window.matchMedia(NARROW_QUERY);
    const sync = () => setNarrow(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return narrow;
}

export function useScrollEdges(ref: RefObject<HTMLElement | null>) {
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth;
      const overflow = max > 2;
      setEdges({
        start: !overflow || el.scrollLeft <= 2,
        end: !overflow || el.scrollLeft >= max - 2,
      });
    };
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", sync);
      observer.disconnect();
    };
  }, [ref]);

  return edges;
}

export function scrollClass(edges: { start: boolean; end: boolean }): string {
  return `${edges.start ? "" : " can-scroll-start"}${edges.end ? "" : " can-scroll-end"}`;
}

export function ViewportSync() {
  const narrow = useNarrowViewport();

  useEffect(() => {
    document.documentElement.dataset.viewport = narrow ? "narrow" : "wide";
  }, [narrow]);

  return null;
}
