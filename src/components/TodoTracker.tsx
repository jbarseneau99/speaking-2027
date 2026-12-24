import { useMemo, useState } from "react";
import { EVENTS } from "../data";
import { useNav } from "../nav";
import { todoSummary, type TodoCounts, type TodoRow } from "../todo";
import type { TodoCategory, TodoStatus } from "../types";
import { StatusBadge } from "./ui";

function ProgressBar({ counts, label }: { counts: TodoCounts; label: string }) {
  const total = counts.total || 1;
  return (
    <div
      className="todo-bar"
      role="img"
      aria-label={`${label}: ${counts.done} Done, ${counts.inProgress} In progress, ${counts.notStarted} Not started`}
    >
      {counts.done > 0 && <span className="todo-seg todo-seg-done" style={{ width: `${(counts.done / total) * 100}%` }} />}
      {counts.inProgress > 0 && (
        <span className="todo-seg todo-seg-progress" style={{ width: `${(counts.inProgress / total) * 100}%` }} />
      )}
      {counts.notStarted > 0 && (
        <span className="todo-seg todo-seg-open" style={{ width: `${(counts.notStarted / total) * 100}%` }} />
      )}
    </div>
  );
}

function CountLine({ counts }: { counts: TodoCounts }) {
  return (
    <p className="todo-counts">
      <span>{counts.done} Done</span>
      <span>{counts.inProgress} In progress</span>
      <span>{counts.notStarted} Not started</span>
    </p>
  );
}

function DrillList({ items }: { items: TodoRow[] }) {
  const { go } = useNav();
  return (
    <ul className="todo-list">
      {items.map((item) => (
        <li key={item.id}>
          <button type="button" className="todo-item" onClick={() => go(item.view, item.eventId)}>
            <span className="todo-item-top">
              <strong>{item.title}</strong>
              <StatusBadge status={item.status} />
            </span>
            <span className="todo-item-note">{item.note}</span>
            <span className="event-go">Open event details</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function TodoTracker() {
  const summary = useMemo(() => todoSummary(), []);
  const [open, setOpen] = useState<TodoCategory | "all" | null>(null);
  const active = summary.categories.find((category) => category.id === open);

  return (
    <section className="card todo-tracker" aria-labelledby="todo-tracker-title">
      <div className="section-head">
        <p className="kicker">Live from event data</p>
        <h2 id="todo-tracker-title">2027 To-Do Tracker</h2>
        <p className="prose">
          {summary.counts.total} core items across {EVENTS.length} events. Counts update automatically when bookings,
          speaking, or fee status change in the event data.
        </p>
      </div>

      <button
        type="button"
        className={`todo-overall${open === "all" ? " is-open" : ""}`}
        aria-expanded={open === "all"}
        onClick={() => setOpen((current) => (current === "all" ? null : "all"))}
      >
        <strong>
          {summary.counts.done} of {summary.counts.total} Done
        </strong>
        <CountLine counts={summary.counts} />
        <ProgressBar counts={summary.counts} label="Overall" />
      </button>

      <div className="todo-legend" aria-label="Status legend">
        {(["Done", "In progress", "Not started"] as TodoStatus[]).map((status) => (
          <span key={status}>
            <i className={`todo-swatch todo-swatch-${status === "Done" ? "done" : status === "In progress" ? "progress" : "open"}`} />
            {status}
          </span>
        ))}
      </div>
      <p className="todo-help">Done includes completed items and items that are not required.</p>

      <div className="todo-tiles">
        {summary.categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`todo-tile${open === category.id ? " is-open" : ""}`}
            aria-expanded={open === category.id}
            onClick={() => setOpen((current) => (current === category.id ? null : category.id))}
          >
            <span className="todo-tile-label">{category.label}</span>
            <strong>
              {category.counts.done} / {category.counts.total}
            </strong>
            <CountLine counts={category.counts} />
            <ProgressBar counts={category.counts} label={category.label} />
          </button>
        ))}
      </div>

      {open === "all" && (
        <div className="todo-drill">
          <h3>All {summary.counts.total} items</h3>
          <DrillList items={summary.rows} />
        </div>
      )}
      {active && (
        <div className="todo-drill">
          <h3>
            {active.label} · {active.counts.total} {active.unit}
          </h3>
          <DrillList items={active.items} />
        </div>
      )}
    </section>
  );
}
