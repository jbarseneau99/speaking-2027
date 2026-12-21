import { useEffect, useRef, type KeyboardEvent } from "react";
import { SITE } from "../data";
import { VIEWS, useNav } from "../nav";
import type { ViewId } from "../types";
import { scrollClass, useScrollEdges } from "../viewport";

const TITLES: Record<ViewId, string> = {
  summary: SITE.title,
  timeline: "Timeline · 2027 Speaking & Events",
  events: "Events · 2027 Speaking & Events",
  speaking: "Speaking & Pitch · 2027",
  budget: "Budget · 2027 Speaking & Events",
  graph: "People & Graph · 2027",
  checklist: "Checklist · 2027 Speaking & Events",
};

function TabCaret({ direction }: { direction: "left" | "right" }) {
  const points = direction === "left" ? "M13 5 L7 11 L13 17" : "M7 5 L13 11 L7 17";
  return (
    <svg viewBox="0 0 20 22" aria-hidden="true">
      <path d={points} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Chrome() {
  const { view, go } = useNav();
  const tabsRef = useRef<HTMLElement>(null);
  const edges = useScrollEdges(tabsRef);

  useEffect(() => {
    document.title = TITLES[view];
  }, [view]);

  useEffect(() => {
    const header = document.querySelector(".topbar");
    if (!header) return;
    const sync = () => {
      document.documentElement.style.setProperty("--header-h", `${Math.ceil(header.getBoundingClientRect().height)}px`);
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(header);
    return () => observer.disconnect();
  }, [view]);

  useEffect(() => {
    const scroller = tabsRef.current;
    const button = document.getElementById(`tab-${view}`);
    if (!scroller || !button) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const left = button.offsetLeft - (scroller.clientWidth - button.clientWidth) / 2;
    scroller.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
  }, [view]);

  const nudgeTabs = (direction: number) => {
    const scroller = tabsRef.current;
    if (!scroller) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollBy({
      left: direction * Math.max(160, scroller.clientWidth * 0.7),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % VIEWS.length;
    if (event.key === "ArrowLeft") next = (index - 1 + VIEWS.length) % VIEWS.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = VIEWS.length - 1;
    const id = VIEWS[next].id;
    go(id);
    document.getElementById(`tab-${id}`)?.focus();
  };

  return (
    <header className="topbar">
      <div className="brand-row">
        <a
          className="brand"
          href="#summary"
          onClick={(event) => {
            event.preventDefault();
            go("summary");
          }}
        >
          <svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="#1c1916" />
            <path d="M8 44c8-16 16-22 24-22s16 6 24 22" fill="none" stroke="#c6a36a" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M16 42c6-9 11-13 16-13s10 4 16 13" fill="none" stroke="#f6f1e7" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="32" cy="18" r="3.2" fill="#c6a36a" />
          </svg>
          <span>
            <span className="brand-name">J. Brant Arseneau</span>
            <span className="brand-kicker">2027 Global Speaking & Events</span>
          </span>
        </a>
        <p className="brand-dates">Jan – Dec 2027 · 8 events</p>
      </div>
      <div className="tab-bar">
        <button
          type="button"
          className="tab-nudge tab-nudge-start"
          aria-label="Show earlier sections"
          disabled={edges.start}
          onClick={() => nudgeTabs(-1)}
        >
          <TabCaret direction="left" />
        </button>
        <nav
          ref={tabsRef}
          id="section-tabs"
          className={`tabs${scrollClass(edges)}`}
          role="tablist"
          aria-label="Site sections"
        >
          {VIEWS.map((item, index) => {
            const selected = view === item.id;
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${item.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => go(item.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
        <button
          type="button"
          className="tab-nudge tab-nudge-end"
          aria-label="Show later sections"
          disabled={edges.end}
          onClick={() => nudgeTabs(1)}
        >
          <TabCaret direction="right" />
        </button>
      </div>
    </header>
  );
}
