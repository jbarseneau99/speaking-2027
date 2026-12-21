import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { CHECKLIST, eventById } from "./data";
import {
  freshState,
  loadState,
  normalizeState,
  saveState,
  serializeState,
  type AppState,
  type LedgerEdit,
  type OutreachEdit,
} from "./storage";
import type { CheckStatus, EventId, OutreachStatus } from "./types";

interface StoreValue {
  state: AppState;
  checkStatus: (id: string) => CheckStatus;
  toggleCheck: (id: string) => void;
  outreachOf: (id: EventId) => OutreachEdit;
  setOutreach: (id: EventId, patch: Partial<OutreachEdit>) => void;
  ledgerNotes: (id: string) => string;
  setLedgerNotes: (id: string, notes: string) => void;
  noteOf: (id: string) => string;
  setNote: (id: string, notes: string) => void;
  opportunityNote: (id: string) => string;
  setOpportunityNote: (id: string, notes: string) => void;
  opportunityLink: (id: string) => string;
  setOpportunityLink: (id: string, link: string) => void;
  graphVersion: number;
  setGraphVersion: (version: number) => void;
  reset: () => void;
  exportJson: () => string;
  importJson: (text: string) => { ok: true } | { ok: false; error: string };
  doneCount: number;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const value = useMemo<StoreValue>(() => {
    const checkStatus = (id: string): CheckStatus => {
      const base = CHECKLIST.find((item) => item.id === id);
      return state.checklist[id] ?? base?.status ?? "pending";
    };
    return {
      state,
      checkStatus,
      doneCount: CHECKLIST.filter((item) => checkStatus(item.id) === "done").length,
      toggleCheck: (id) => {
        setState((current) => {
          const base = CHECKLIST.find((item) => item.id === id);
          if (!base) return current;
          const shown = current.checklist[id] ?? base.status;
          const next: CheckStatus = shown === "done" ? base.status : "done";
          const checklist = { ...current.checklist };
          if (next === base.status) delete checklist[id];
          else checklist[id] = next;
          return { ...current, checklist };
        });
      },
      outreachOf: (id) => {
        const event = eventById(id);
        return (
          state.outreach[id] ?? {
            status: event?.speaking.outreachStatus ?? "Not started",
            notes: "",
          }
        );
      },
      setOutreach: (id, patch) => {
        setState((current) => {
          const event = eventById(id);
          const prev = current.outreach[id] ?? {
            status: (event?.speaking.outreachStatus ?? "Not started") as OutreachStatus,
            notes: "",
          };
          return {
            ...current,
            outreach: {
              ...current.outreach,
              [id]: {
                status: patch.status ?? prev.status,
                notes: patch.notes ?? prev.notes,
              },
            },
          };
        });
      },
      ledgerNotes: (id) => state.ledger[id]?.notes ?? "",
      setLedgerNotes: (id, notes) => {
        setState((current) => {
          const ledger: Record<string, LedgerEdit> = { ...current.ledger, [id]: { notes } };
          if (!notes.trim()) delete ledger[id];
          return { ...current, ledger };
        });
      },
      noteOf: (id) => state.notes[id] ?? "",
      setNote: (id, notes) => {
        setState((current) => {
          const next = { ...current.notes };
          if (!notes.trim()) delete next[id];
          else next[id] = notes;
          return { ...current, notes: next };
        });
      },
      opportunityNote: (id) => state.opportunityNotes[id] ?? "",
      setOpportunityNote: (id, notes) => {
        setState((current) => {
          const next = { ...current.opportunityNotes };
          if (!notes.trim()) delete next[id];
          else next[id] = notes;
          return { ...current, opportunityNotes: next };
        });
      },
      opportunityLink: (id) => state.opportunityLinks[id] ?? "",
      setOpportunityLink: (id, link) => {
        setState((current) => {
          const next = { ...current.opportunityLinks };
          if (!link.trim()) delete next[id];
          else next[id] = link.trim();
          return { ...current, opportunityLinks: next };
        });
      },
      graphVersion: state.graphVersion,
      setGraphVersion: (version) => {
        setState((current) => (current.graphVersion === version ? current : { ...current, graphVersion: version }));
      },
      reset: () => setState(freshState()),
      exportJson: () => serializeState(state),
      importJson: (text) => {
        try {
          const parsed = normalizeState(JSON.parse(text));
          if (!parsed) return { ok: false, error: "That file is not an export from this page." };
          setState(parsed);
          return { ok: true };
        } catch {
          return { ok: false, error: "That file could not be read as JSON." };
        }
      },
    };
  }, [state]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}
