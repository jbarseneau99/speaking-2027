import { useMemo, useState } from "react";
import { EVENTS, MONTHS } from "../data";
import { useNav } from "../nav";
import type { EventRecord } from "../types";
import { LikelihoodBadge } from "./ui";

type Filter = "all" | "easy" | "confirmed" | "unconfirmed";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "easy", label: "Easy Speaking Targets" },
  { id: "confirmed", label: "Confirmed Bookings" },
  { id: "unconfirmed", label: "Unconfirmed Dates" },
];

function dayOfYear(iso: string): number {
  const date = new Date(`${iso}T00:00:00Z`);
  const start = Date.UTC(2027, 0, 1);
  return Math.round((date.getTime() - start) / 86400000);
}

function span(start: string, end: string) {
  const left = (dayOfYear(start) / 365) * 100;
  const width = Math.max(((dayOfYear(end) - dayOfYear(start) + 1) / 365) * 100, 2.8);
  return { left: `${left}%`, width: `${width}%` };
}

function windowFor(event: EventRecord) {
  const starts = event.travel.map((item) => item.start).sort();
  const ends = event.travel.map((item) => item.end).sort();
  return {
    start: starts[0] ?? event.start,
    end: ends[ends.length - 1] ?? event.end,
    status: event.datesUnconfirmed ? "unconfirmed" : event.confirmedBooking ? "confirmed" : "option",
  };
}

function matches(event: EventRecord, filter: Filter): boolean {
  if (filter === "easy") return event.speaking.likelihood === "Easy";
  if (filter === "confirmed") return event.confirmedBooking;
  if (filter === "unconfirmed") return event.datesUnconfirmed;
  return true;
}

export function TimelineView() {
  const { go } = useNav();
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState(EVENTS[0].id);
  const visible = useMemo(() => EVENTS.filter((event) => matches(event, filter)), [filter]);
  const active = visible.find((event) => event.id === selected) ?? visible[0] ?? null;

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">January – December 2027</p>
        <h1>Year timeline</h1>
        <p>
          All eight events plotted across 2027. Travel windows sit with the event. Sun Valley and ADFW stay as
          month-wide bands because their dates are unconfirmed.
        </p>
      </header>

      <div className="chip-row" role="group" aria-label="Timeline filters">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={filter === item.id ? "chip on" : "chip"}
            aria-pressed={filter === item.id}
            onClick={() => {
              setFilter(item.id);
              const next = EVENTS.find((event) => matches(event, item.id));
              if (next) setSelected(next.id);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="year-scroll" tabIndex={0} aria-label="Horizontal 2027 timeline">
        <div className="year-chart">
          <div className="year-months">
            {MONTHS.map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>
          {visible.map((event) => (
            <button
              key={event.id}
              type="button"
              className={`year-row${active?.id === event.id ? " is-hot" : ""}`}
              onClick={() => setSelected(event.id)}
            >
              <span className="year-label">
                <small>{event.dateLabel}</small>
                <strong>{event.short}</strong>
              </span>
              <span className="year-track">
                <i
                  className={`year-bar year-${windowFor(event).status}${event.datesUnconfirmed ? " is-open-dates" : ""}`}
                  style={span(windowFor(event).start, windowFor(event).end)}
                  title={event.name}
                />
              </span>
            </button>
          ))}
          {visible.length === 0 && <p className="muted">Nothing in this filter.</p>}
        </div>
      </div>
      <p className="scroll-cue">Swipe sideways to see the full year on a narrow screen.</p>

      {active && (
        <section className="card plot-detail-card">
          <p className="kicker">{active.dateLabel}</p>
          <h2>{active.name}</h2>
          <div className="badge-row">
            <LikelihoodBadge value={active.speaking.likelihood} />
            {active.datesUnconfirmed && <span className="badge badge-waiting">Dates unconfirmed</span>}
            {active.confirmedBooking && <span className="badge badge-confirmed">Confirmed booking</span>}
          </div>
          <p className="prose">{active.city}</p>
          <ul className="plain-list">
            {active.travel.map((window) => (
              <li key={window.id}>
                <strong>{window.label}</strong>
                <span>{window.detail}</span>
              </li>
            ))}
          </ul>
          <p className="prose">{active.speaking.nextStep}</p>
          <button type="button" className="btn" onClick={() => go("events", active.id)}>
            Open event details
          </button>
        </section>
      )}
    </div>
  );
}
