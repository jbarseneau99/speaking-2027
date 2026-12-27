import { useEffect, useState } from "react";
import {
  ADFW_2026,
  DAVOS_LODGING,
  EVENTS,
  MILKEN_FLIGHTS,
  SITE,
  eventById,
  money,
} from "../data";
import { useNav } from "../nav";
import { useStore } from "../state";
import type { EventId, EventRecord, MoneyLine } from "../types";
import { CostBadge, LikelihoodBadge, OptionalBadge } from "./ui";

function BudgetLine({ line }: { line: MoneyLine }) {
  return (
    <li className={`budget-line kind-${line.kind}`}>
      <div>
        <strong>{line.label}</strong>
        <p>{line.detail}</p>
      </div>
      <div className="budget-amt">
        <CostBadge kind={line.kind} />
        <span>{line.amount === null ? "—" : money(line.amount)}</span>
      </div>
    </li>
  );
}

function EventDetail({ event }: { event: EventRecord }) {
  const store = useStore();
  const outreach = store.outreachOf(event.id);

  return (
    <article className="stack" id={event.id}>
      <header className="page-intro">
        <p className="kicker">{event.dateLabel}</p>
        <h1>{event.name}</h1>
        <p>{event.city}</p>
      </header>

      <div className="badge-row">
        <LikelihoodBadge value={event.speaking.likelihood} />
        <span className="badge badge-pending">{outreach.status}</span>
        {event.optional && <OptionalBadge />}
        {event.datesUnconfirmed && <span className="badge badge-waiting">Dates unconfirmed</span>}
      </div>

      <section className="card">
        <h2>Place and status</h2>
        <dl className="fact-list">
          <div>
            <dt>Venue</dt>
            <dd>{event.venue || "Not recorded"}</dd>
          </div>
          {event.address && (
            <div>
              <dt>Address</dt>
              <dd>{event.address}</dd>
            </div>
          )}
          {event.theme && (
            <div>
              <dt>Theme</dt>
              <dd>{event.theme}</dd>
            </div>
          )}
          <div>
            <dt>Registration</dt>
            <dd>{event.registration}</dd>
          </div>
          <div>
            <dt>Flights</dt>
            <dd>{event.flightStatus}</dd>
          </div>
          <div>
            <dt>Hotel</dt>
            <dd>{event.hotelStatus}</dd>
          </div>
        </dl>
        {event.url && (
          <p>
            <a href={event.url} target="_blank" rel="noreferrer">
              Event source
            </a>
          </p>
        )}
        <p className="prose">{event.notes}</p>
      </section>

      {event.id === "davos" && (
        <section className="card">
          <h2>Walkable lodging shortlist</h2>
          <p className="prose">Availability for Jan 17 to 22 is not confirmed at any of these. Hotel Pischa is ruled out.</p>
          <ul className="plain-list">
            {DAVOS_LODGING.map((hotel) => (
              <li key={hotel.name}>
                <strong>{hotel.name}</strong>
                <span>
                  {hotel.address} · {hotel.walk} · {hotel.status}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {event.id === "milken" && (
        <section className="card">
          <h2>May 1 Air Canada outbound</h2>
          <p className="prose">
            Booked / Actual: AC 787, Sat May 1, 12:45 PM EDT Toronto Pearson T1 to 3:10 PM PDT LAX T6. Nonstop, Airbus
            A321-200. Business Class Standard (Z). No seat selected yet. Return planned for Thu May 6, 2027, Air Canada
            nonstop LAX to YYZ, Business; not booked.
          </p>
          <ul className="plain-list">
            {MILKEN_FLIGHTS.map((flight) => (
              <li key={flight.time}>
                <strong>{flight.time}</strong>
                <span>
                  {flight.cabin} · {flight.note}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card">
        <h2>Budget</h2>
        <ul className="budget-lines">
          <BudgetLine line={event.budget.outbound} />
          <BudgetLine line={event.budget.inbound} />
          <BudgetLine line={event.budget.hotel} />
          <BudgetLine line={event.budget.fees} />
        </ul>
        <p className="budget-total">
          Event total {money(event.budget.total)} · actual {money(event.budget.actual)} · estimate{" "}
          {money(event.budget.estimate)}
        </p>
        {event.id === "milken" && (
          <p className="callout callout-warning">
            <span className="callout-label">Milken fee</span>
            Estimate US$35,000, set Dec 24, 2026. No public fee list. May 2026 press reported US$35,000 to US$75,000+.
          </p>
        )}
        {event.id === "davos" && (
          <p className="callout callout-info">
            <span className="callout-label">Davos fees</span>
            Excluded. The Annual Meeting is invitation-only.
          </p>
        )}
        {event.id === "miami" && (
          <p className="callout callout-info">
            <span className="callout-label">Shared FII membership</span>
            Conference fees are US$0.00 incremental. The US$17,250.00 FII Institute annual membership is shared with
            FII10 Riyadh (Oct 25–28, 2027) and is already budgeted once on FII10.
          </p>
        )}
      </section>

      <section className="card">
        <h2>Speaking</h2>
        <dl className="fact-list">
          <div>
            <dt>Selection model</dt>
            <dd>{event.speaking.selection}</dd>
          </div>
          <div>
            <dt>Pitch angle</dt>
            <dd>{event.speaking.pitchAngle}</dd>
          </div>
          <div>
            <dt>Next step</dt>
            <dd>{event.speaking.nextStep}</dd>
          </div>
          <div>
            <dt>Prior notes</dt>
            <dd>{event.speaking.priorNotes}</dd>
          </div>
        </dl>
        {event.id === "adfw" && (
          <p className="callout callout-warning">
            <span className="callout-label">ADFW video</span>
            Aaron’s ADFW video is pending receipt.
          </p>
        )}
      </section>

      <section className="card">
        <h2>Notes</h2>
        <textarea
          value={store.noteOf(`event:${event.id}`)}
          onChange={(change) => store.setNote(`event:${event.id}`, change.target.value)}
          rows={4}
          placeholder="Custom notes for this event"
        />
      </section>
    </article>
  );
}

function AdfwReference() {
  return (
    <article className="stack" id="adfw-2026">
      <header className="page-intro">
        <p className="kicker">{ADFW_2026.dateLabel}</p>
        <h1>{ADFW_2026.name}</h1>
        <p>
          {ADFW_2026.city} · {ADFW_2026.venue}
        </p>
      </header>
      <p className="prose">{ADFW_2026.notes}</p>
      <p className="prose">{ADFW_2026.registration}</p>
      {ADFW_2026.panels.map((panel) => (
        <section key={panel.id} className="card">
          <p className="kicker">{panel.when}</p>
          <h2>{panel.title}</h2>
          <p className="prose">{panel.stage}</p>
          <dl className="fact-list">
            <div>
              <dt>Moderator</dt>
              <dd>{panel.moderator}</dd>
            </div>
            <div>
              <dt>Co-panelists</dt>
              <dd>{panel.panelists}</dd>
            </div>
          </dl>
          <ul className="quote-list">
            {panel.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      ))}
      <p>
        <a href={SITE.adfw2026} target="_blank" rel="noreferrer">
          ADFW 2026 trip site
        </a>
      </p>
    </article>
  );
}

export function EventsView() {
  const { anchor } = useNav();
  const initial = (anchor && (eventById(anchor) || anchor === "adfw-2026") ? anchor : "davos") as EventId;
  const [selected, setSelected] = useState<EventId>(initial);

  useEffect(() => {
    if (anchor && (eventById(anchor) || anchor === "adfw-2026")) setSelected(anchor as EventId);
  }, [anchor]);

  const event = eventById(selected);

  return (
    <div className="events-layout">
      <nav className="event-menu" aria-label="Events">
        {EVENTS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={selected === item.id ? "on" : ""}
            onClick={() => setSelected(item.id)}
          >
            <small>{item.dateLabel}</small>
            <strong>{item.short}</strong>
            {item.optional && <OptionalBadge />}
          </button>
        ))}
        <button type="button" className={selected === "adfw-2026" ? "on" : ""} onClick={() => setSelected("adfw-2026")}>
          <small>Dec 6–12, 2026</small>
          <strong>ADFW 2026</strong>
        </button>
      </nav>
      <div>{selected === "adfw-2026" ? <AdfwReference /> : event ? <EventDetail event={event} /> : null}</div>
    </div>
  );
}
