import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { ViewId } from "./types";

export const VIEWS: { id: ViewId; label: string }[] = [
  { id: "summary", label: "Summary" },
  { id: "timeline", label: "Timeline" },
  { id: "events", label: "Events" },
  { id: "speaking", label: "Speaking & Pitch" },
  { id: "network", label: "Network" },
  { id: "budget", label: "Budget" },
  { id: "checklist", label: "Checklist" },
];

const VIEW_IDS = new Set<string>(VIEWS.map((view) => view.id));

interface NavValue {
  view: ViewId;
  anchor?: string;
  go: (view: ViewId, anchor?: string) => void;
}

const NavContext = createContext<NavValue | null>(null);

function parseHash(): { view: ViewId; anchor?: string } {
  const raw = window.location.hash.replace(/^#/, "");
  const [viewPart, anchorPart] = raw.split("/");
  const normalized = viewPart === "graph" || viewPart === "opportunities" ? "network" : viewPart;
  const view = VIEW_IDS.has(normalized) ? (normalized as ViewId) : "summary";
  const anchor = anchorPart && /^[a-z0-9:-]+$/.test(anchorPart) ? anchorPart : undefined;
  return anchor ? { view, anchor } : { view };
}

export function NavProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(parseHash);

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash;
      if (hash === "#graph" || hash.startsWith("#graph/") || hash === "#opportunities" || hash.startsWith("#opportunities/")) {
        const next = hash.replace(/^#(graph|opportunities)/, "#network");
        window.history.replaceState(null, "", next);
      }
      setState(parseHash());
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
    let second = 0;
    const first = window.requestAnimationFrame(() => {
      second = window.requestAnimationFrame(() => {
        if (state.anchor) {
          const target = document.getElementById(state.anchor);
          if (target) {
            target.scrollIntoView({ behavior, block: "start" });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior });
      });
    });
    return () => {
      window.cancelAnimationFrame(first);
      window.cancelAnimationFrame(second);
    };
  }, [state.view, state.anchor]);

  const go = (view: ViewId, anchor?: string) => {
    const next = anchor ? `#${view}/${anchor}` : `#${view}`;
    if (window.location.hash === next) {
      setState(anchor ? { view, anchor } : { view });
      return;
    }
    window.location.hash = next;
  };

  return <NavContext.Provider value={{ view: state.view, anchor: state.anchor, go }}>{children}</NavContext.Provider>;
}

export function useNav(): NavValue {
  const value = useContext(NavContext);
  if (!value) throw new Error("useNav must be used inside NavProvider");
  return value;
}
