import { EVENTS } from "./data";
import type { EventId, EventRecord, TodoCategory, TodoItem, TodoStatus, ViewId } from "./types";

export const TODO_STATUSES: TodoStatus[] = ["Done", "In progress", "Not started"];

export const TODO_CATEGORIES: { id: TodoCategory; label: string; unit: string }[] = [
  { id: "flights", label: "Flights", unit: "legs" },
  { id: "hotels", label: "Hotels", unit: "stays" },
  { id: "speaking", label: "Speaking", unit: "requests" },
  { id: "fees", label: "Fees", unit: "conversations" },
];

export interface TodoRow {
  id: string;
  category: TodoCategory;
  eventId: EventId;
  eventShort: string;
  title: string;
  status: TodoStatus;
  note: string;
  view: ViewId;
}

export interface TodoCounts {
  total: number;
  done: number;
  inProgress: number;
  notStarted: number;
}

function row(
  event: EventRecord,
  category: TodoCategory,
  id: string,
  title: string,
  item: TodoItem,
  view: ViewId,
): TodoRow {
  return {
    id,
    category,
    eventId: event.id,
    eventShort: event.short,
    title,
    status: item.status,
    note: item.note,
    view,
  };
}

export function todoRows(events: EventRecord[] = EVENTS): TodoRow[] {
  return events.flatMap((event) => [
    row(event, "flights", `${event.id}-outbound`, `${event.short} outbound`, event.todo.outbound, "events"),
    row(event, "flights", `${event.id}-return`, `${event.short} return`, event.todo.inbound, "events"),
    row(event, "hotels", `${event.id}-hotel`, `${event.short} hotel`, event.todo.hotel, "events"),
    row(event, "speaking", `${event.id}-speaking`, `${event.short} speaking`, event.todo.speaking, "events"),
    row(event, "fees", `${event.id}-fee`, `${event.short} fee`, event.todo.fee, "events"),
  ]);
}

export function countTodos(rows: TodoRow[]): TodoCounts {
  return {
    total: rows.length,
    done: rows.filter((item) => item.status === "Done").length,
    inProgress: rows.filter((item) => item.status === "In progress").length,
    notStarted: rows.filter((item) => item.status === "Not started").length,
  };
}

export function todoSummary(events: EventRecord[] = EVENTS) {
  const rows = todoRows(events);
  const categories = TODO_CATEGORIES.map((category) => {
    const items = rows.filter((item) => item.category === category.id);
    return { ...category, items, counts: countTodos(items) };
  });
  return { rows, counts: countTodos(rows), categories };
}
