import { useEffect, useMemo, useRef, useState } from "react";
import { EVENTS, GRAPH_EDGES, GRAPH_NODES } from "../data";
import type { NodeKind } from "../types";
import { useNarrowViewport } from "../viewport";

const KINDS: { id: "all" | NodeKind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "person", label: "Person" },
  { id: "org", label: "Organization" },
  { id: "event", label: "Event" },
  { id: "place", label: "Place" },
  { id: "travel", label: "Travel" },
  { id: "task", label: "Task" },
];

export function GraphView() {
  const [kind, setKind] = useState<(typeof KINDS)[number]["id"]>("all");
  const [eventId, setEventId] = useState("all");
  const [role, setRole] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(GRAPH_NODES[0].id);
  const narrow = useNarrowViewport();
  const primed = useRef(false);

  const roles = useMemo(() => [...new Set(GRAPH_NODES.map((node) => node.role))].sort(), []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GRAPH_NODES.filter((node) => {
      if (kind !== "all" && node.kind !== kind) return false;
      if (eventId !== "all" && !node.eventIds.includes(eventId as (typeof node.eventIds)[number])) return false;
      if (role !== "all" && node.role !== role) return false;
      if (q && !`${node.label} ${node.role} ${node.detail}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [kind, eventId, role, query]);

  const active = GRAPH_NODES.find((node) => node.id === selected) ?? visible[0] ?? null;
  const links = active
    ? GRAPH_EDGES.filter((edge) => edge.from === active.id || edge.to === active.id)
    : [];

  useEffect(() => {
    if (!narrow) return;
    if (!primed.current) {
      primed.current = true;
      return;
    }
    const detail = document.getElementById("graph-detail");
    if (!detail) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    detail.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [selected, narrow]);

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">Single graph</p>
        <h1>People & Graph</h1>
        <p>
          People, organizations, events, places, travel, and tasks from the 2027 graph, plus the speaking contacts
          named in the outreach notes. Filter by person, organization, event, or role.
        </p>
      </header>

      <div className="filter-grid">
        <label>
          Search
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, role, or note" />
        </label>
        <label>
          Kind
          <select value={kind} onChange={(event) => setKind(event.target.value as typeof kind)}>
            {KINDS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Event
          <select value={eventId} onChange={(event) => setEventId(event.target.value)}>
            <option value="all">All events</option>
            {EVENTS.map((event) => (
              <option key={event.id} value={event.id}>
                {event.dateLabel} {event.short}
              </option>
            ))}
            <option value="adfw-2026">ADFW 2026</option>
          </select>
        </label>
        <label>
          Role
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="all">All roles</option>
            {roles.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="graph-layout">
        <ul className="node-list">
          {visible.map((node) => (
            <li key={node.id}>
              <button
                type="button"
                className={active?.id === node.id ? "on" : ""}
                onClick={() => setSelected(node.id)}
              >
                <small>{node.kind}</small>
                <strong>{node.label}</strong>
                <span>{node.role}</span>
              </button>
            </li>
          ))}
          {visible.length === 0 && <li className="muted">No matching nodes.</li>}
        </ul>
        {active && (
          <section className="card graph-detail" id="graph-detail">
            <p className="kicker">{active.kind}</p>
            <h2>{active.label}</h2>
            <p className="prose">{active.detail}</p>
            <p className="muted">Role: {active.role}</p>
            <h3>Connections</h3>
            <ul className="plain-list">
              {links.map((edge) => {
                const otherId = edge.from === active.id ? edge.to : edge.from;
                const other = GRAPH_NODES.find((node) => node.id === otherId);
                return (
                  <li key={`${edge.type}-${edge.from}-${edge.to}`}>
                    <button type="button" className="linkish" onClick={() => other && setSelected(other.id)}>
                      <strong>
                        {edge.type} · {other?.label ?? otherId}
                      </strong>
                      <span>
                        {edge.status}
                        {edge.note ? ` · ${edge.note}` : ""}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
