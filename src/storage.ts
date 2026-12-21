import { CHECKLIST, EVENTS, LEDGER, OUTREACH_STATUSES } from "./data";
import { LATEST_GRAPH_VERSION, exportGraphPayload } from "./graph";
import type { CheckStatus, OutreachStatus } from "./types";

export const STORE_KEY = "jba2027.events.v1";
const KIND = "jba-2027-speaking-events";

export interface OutreachEdit {
  status: OutreachStatus;
  notes: string;
}

export interface LedgerEdit {
  notes: string;
}

export interface AppState {
  checklist: Record<string, CheckStatus>;
  outreach: Record<string, OutreachEdit>;
  ledger: Record<string, LedgerEdit>;
  notes: Record<string, string>;
  opportunityNotes: Record<string, string>;
  opportunityLinks: Record<string, string>;
  graphVersion: number;
}

const CHECK_IDS = new Set(CHECKLIST.map((item) => item.id));
const EVENT_IDS = new Set(EVENTS.map((item) => item.id));
const LEDGER_IDS = new Set(LEDGER.map((item) => item.id));
const CHECK_STATUSES = new Set<CheckStatus>(["pending", "waiting", "done"]);
const OUTREACH = new Set<string>(OUTREACH_STATUSES);

export function freshState(): AppState {
  return {
    checklist: {},
    outreach: {},
    ledger: {},
    notes: {},
    opportunityNotes: {},
    opportunityLinks: {},
    graphVersion: LATEST_GRAPH_VERSION,
  };
}

function readStorage(): string | null {
  try {
    return localStorage.getItem(STORE_KEY);
  } catch {
    return null;
  }
}

function writeStorage(value: string): void {
  try {
    localStorage.setItem(STORE_KEY, value);
  } catch {
    /* Private mode or a full disk should not break the page. */
  }
}

function clip(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, max);
}

function blockedId(id: string): boolean {
  return id === "__proto__" || id === "constructor" || id === "prototype";
}

export function normalizeState(raw: unknown): AppState | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;
  if (record.version !== 1 || record.kind !== KIND) return null;

  const checklist: Record<string, CheckStatus> = {};
  if (record.checklist && typeof record.checklist === "object") {
    for (const [id, status] of Object.entries(record.checklist as Record<string, unknown>)) {
      if (!CHECK_IDS.has(id) || blockedId(id)) continue;
      if (typeof status === "string" && CHECK_STATUSES.has(status as CheckStatus)) {
        checklist[id] = status as CheckStatus;
      }
    }
  }

  const outreach: Record<string, OutreachEdit> = {};
  if (record.outreach && typeof record.outreach === "object") {
    for (const [id, value] of Object.entries(record.outreach as Record<string, unknown>)) {
      if (!EVENT_IDS.has(id as (typeof EVENTS)[number]["id"]) || blockedId(id) || !value || typeof value !== "object") {
        continue;
      }
      const row = value as Record<string, unknown>;
      const status = typeof row.status === "string" && OUTREACH.has(row.status) ? (row.status as OutreachStatus) : "Not started";
      outreach[id] = { status, notes: clip(row.notes, 800) };
    }
  }

  const ledger: Record<string, LedgerEdit> = {};
  if (record.ledger && typeof record.ledger === "object") {
    for (const [id, value] of Object.entries(record.ledger as Record<string, unknown>)) {
      if (!LEDGER_IDS.has(id) || blockedId(id) || !value || typeof value !== "object") continue;
      const row = value as Record<string, unknown>;
      ledger[id] = { notes: clip(row.notes, 800) };
    }
  }

  const notes: Record<string, string> = {};
  if (record.notes && typeof record.notes === "object") {
    for (const [id, value] of Object.entries(record.notes as Record<string, unknown>)) {
      if (blockedId(id) || id.length > 80) continue;
      const text = clip(value, 1200);
      if (text) notes[id] = text;
    }
  }

  const opportunityNotes: Record<string, string> = {};
  if (record.opportunityNotes && typeof record.opportunityNotes === "object") {
    for (const [id, value] of Object.entries(record.opportunityNotes as Record<string, unknown>)) {
      if (blockedId(id) || id.length > 80) continue;
      const text = clip(value, 1200);
      if (text) opportunityNotes[id] = text;
    }
  }

  const opportunityLinks: Record<string, string> = {};
  if (record.opportunityLinks && typeof record.opportunityLinks === "object") {
    for (const [id, value] of Object.entries(record.opportunityLinks as Record<string, unknown>)) {
      if (blockedId(id) || id.length > 80) continue;
      const text = clip(value, 400);
      if (text) opportunityLinks[id] = text;
    }
  }

  const graphVersion =
    typeof record.graphVersion === "number" && record.graphVersion >= 1 && record.graphVersion <= LATEST_GRAPH_VERSION
      ? record.graphVersion
      : LATEST_GRAPH_VERSION;

  return { checklist, outreach, ledger, notes, opportunityNotes, opportunityLinks, graphVersion };
}

export function serializeState(state: AppState): string {
  return JSON.stringify(
    {
      version: 1,
      kind: KIND,
      ...state,
      graph: exportGraphPayload(state.graphVersion),
    },
    null,
    2,
  );
}

export function loadState(): AppState {
  const raw = readStorage();
  if (!raw) return freshState();
  try {
    return normalizeState(JSON.parse(raw)) ?? freshState();
  } catch {
    return freshState();
  }
}

export function saveState(state: AppState): void {
  writeStorage(serializeState(state));
}
