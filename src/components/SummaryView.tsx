import { EVENTS, KPIS, SHOW_SUPPORT, SITE, money } from "../data";
import { useNav } from "../nav";
import { TodoTracker } from "./TodoTracker";
import { LikelihoodBadge, OptionalBadge } from "./ui";

export function SummaryView() {
  const { go } = useNav();

  return (
    <div className="stack">
      <header className="hero">
        <div className="hero-copy">
          <p className="kicker">{SITE.prepared}</p>
          <h1>2027 Global Speaking & Events</h1>
          <p className="lede">Nine events, from Davos in January through Abu Dhabi Finance Week in December.</p>
          <p className="prose">
            A working book for J. Brant Arseneau: dates, travel, budget, and speaking routes. None of the nine events
            publishes an open 2027 call for speakers. Liquidity Summit, All-In Summit, and ADFW are rated Easy. Aaron’s
            ADFW video is still pending receipt.
          </p>
        </div>
      </header>

      <section className="stats" aria-label="Headline figures">
        <article>
          <p>Events</p>
          <strong>{KPIS.events}</strong>
          <span>Davos through ADFW</span>
        </article>
        <article>
          <p>{SHOW_SUPPORT ? "Category 1 budget" : "Budget"}</p>
          <strong>{money(KPIS.category1)}</strong>
          <span>Flights, hotels, and fees</span>
        </article>
        <article>
          <p>Confirmed actuals</p>
          <strong>{money(KPIS.actuals)}</strong>
          <span>Davos outbound and return, Milken outbound, Liquidity deposit, and Milken hotel</span>
        </article>
        <article>
          <p>Easy speaking targets</p>
          <strong>{KPIS.easyTargets}</strong>
          <span>Liquidity, All-In Summit, ADFW</span>
        </article>
      </section>

      <TodoTracker />

      <section className="stack">
        <div className="section-head">
          <p className="kicker">Chronological</p>
          <h2>The 2027 year</h2>
        </div>
        <ol className="event-cards">
          {EVENTS.map((event) => (
            <li key={event.id}>
              <button type="button" className="event-card" onClick={() => go("events", event.id)}>
                <span className="event-date">{event.dateLabel}</span>
                <strong>{event.name}</strong>
                <span className="event-place">{event.city}</span>
                <span className="badge-row">
                  <LikelihoodBadge value={event.speaking.likelihood} />
                  {event.optional && <OptionalBadge />}
                  {event.datesUnconfirmed && <span className="badge badge-waiting">Dates unconfirmed</span>}
                  {event.confirmedBooking && <span className="badge badge-confirmed">Confirmed booking</span>}
                </span>
                <span className="event-go">Open event details</span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      <section className="card">
        <p className="kicker">Reference</p>
        <h2>ADFW 2026</h2>
        <p className="prose">
          Brant spoke on two panels at Abu Dhabi Finance Week 2026. That week is the proof point for the December 2027
          return.
        </p>
        <button type="button" className="btn" onClick={() => go("events", "adfw-2026")}>
          Open the ADFW 2026 panels
        </button>
      </section>
    </div>
  );
}
