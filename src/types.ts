export type ViewId =
  | "summary"
  | "timeline"
  | "events"
  | "speaking"
  | "network"
  | "budget"
  | "checklist";

export type EventId =
  | "davos"
  | "miami"
  | "milken"
  | "liquidity"
  | "superreturn"
  | "sunvalley"
  | "allin"
  | "fii"
  | "adfw"
  | "adfw-2026";

export type CostKind = "actual" | "estimate" | "none" | "unpublished" | "invitation";

export type Likelihood = "Easy" | null;

export type OutreachStatus = "Not started" | "Outreach sent" | "In discussion" | "In progress" | "Waiting" | "Confirmed";

export type NodeKind = "person" | "org" | "event" | "place" | "travel" | "task";

export type CheckStatus = "pending" | "waiting" | "done";

/** Tracker statuses. `Done` covers completed items and items that are not required. */
export type TodoStatus = "Done" | "In progress" | "Not started";

export type TodoCategory = "flights" | "hotels" | "speaking" | "fees";

export interface TodoItem {
  status: TodoStatus;
  note: string;
}

export interface EventTodo {
  outbound: TodoItem;
  inbound: TodoItem;
  hotel: TodoItem;
  speaking: TodoItem;
  fee: TodoItem;
}

export interface MoneyLine {
  amount: number | null;
  kind: CostKind;
  label: string;
  detail: string;
}

export interface EventBudget {
  outbound: MoneyLine;
  inbound: MoneyLine;
  hotel: MoneyLine;
  fees: MoneyLine;
  total: number;
  actual: number;
  estimate: number;
  hotelNote: string;
}

export interface TravelWindow {
  id: string;
  label: string;
  start: string;
  end: string;
  status: "confirmed" | "option" | "open" | "unconfirmed";
  detail: string;
}

export interface SpeakingInfo {
  likelihood: Likelihood;
  outreachStatus: OutreachStatus;
  selection: string;
  pitchAngle: string;
  nextStep: string;
  priorNotes: string;
  lastActivity: string;
  contactCount: number;
}

export interface EventRecord {
  id: EventId;
  short: string;
  name: string;
  dateLabel: string;
  start: string;
  end: string;
  month: number;
  datesUnconfirmed: boolean;
  optional: boolean;
  city: string;
  venue: string;
  address: string;
  url: string;
  theme: string;
  registration: string;
  flightStatus: string;
  hotelStatus: string;
  notes: string;
  speaking: SpeakingInfo;
  budget: EventBudget;
  travel: TravelWindow[];
  confirmedBooking: boolean;
  todo: EventTodo;
}

export interface ContactRecord {
  id: string;
  eventId: EventId;
  dateLabel: string;
  eventName: string;
  name: string;
  orgRole: string;
  type: string;
  channel: string;
  history: string;
  notes: string;
}

export interface LedgerRecord {
  id: string;
  date: string;
  eventId: EventId;
  eventName: string;
  party: string;
  channel: string;
  category: string;
  direction: string;
  summary: string;
  outcome: string;
  followUp: string;
}

export interface GraphNode {
  id: string;
  kind: NodeKind;
  label: string;
  role: string;
  eventIds: EventId[];
  detail: string;
}

export interface GraphEdge {
  type: string;
  from: string;
  to: string;
  status: string;
  note: string;
}

export interface ChecklistItem {
  id: string;
  group: string;
  eventId: EventId | "speaking" | "year";
  title: string;
  detail: string;
  status: CheckStatus;
}

export interface SupportLine {
  item: string;
  type: string;
  low: number;
  high: number;
  midpoint: number;
  notes: string;
}

export interface PanelRecord {
  id: string;
  when: string;
  title: string;
  stage: string;
  moderator: string;
  panelists: string;
  notes: string[];
}
