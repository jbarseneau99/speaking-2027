import { useMemo, useState } from "react";
import { CONTACTS, EVENTS, KPIS, LEDGER, OUTREACH_STATUSES, PITCH, SITE } from "../data";
import { useStore } from "../state";
import type { EventId, OutreachStatus } from "../types";
import { ChannelLink, LikelihoodBadge, OptionalBadge } from "./ui";

type SubTab = "status" | "contacts" | "ledger" | "pitch";

export function SpeakingView() {
  const store = useStore();
  const [tab, setTab] = useState<SubTab>("status");
  const [likelihood, setLikelihood] = useState<"all" | "easy" | "unrated">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | OutreachStatus>("all");

  const rows = useMemo(() => {
    return EVENTS.filter((event) => {
      const current = store.outreachOf(event.id).status;
      if (likelihood === "easy" && event.speaking.likelihood !== "Easy") return false;
      if (likelihood === "unrated" && event.speaking.likelihood === "Easy") return false;
      if (statusFilter !== "all" && current !== statusFilter) return false;
      return true;
    });
  }, [likelihood, statusFilter, store]);

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">Outreach workbook · December 20, 2026</p>
        <h1>Speaking & Pitch</h1>
        <p>
          Nine target events and 20 contacts. Davos is in discussion after Dec 24–25 side-event enquiries. Milken and
          SuperReturn speaker enquiries were sent Dec 24. FII PRIORITY Miami and FII10 stay in discussion after the Dec 27
          Membership Team update. Status and notes save in this browser. Aaron’s ADFW video is pending receipt.
        </p>
      </header>

      <div className="chip-row" role="tablist" aria-label="Speaking sections">
        {(
          [
            ["status", "Status"],
            ["contacts", "Contacts"],
            ["ledger", "Communication Ledger"],
            ["pitch", "Pitch"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={tab === id ? "chip on" : "chip"}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "status" && (
        <section className="stack">
          <div className="stats">
            <article>
              <p>Not started</p>
              <strong>{KPIS.notStarted}</strong>
            </article>
            <article>
              <p>Rated Easy</p>
              <strong>{KPIS.easyTargets}</strong>
            </article>
            <article>
              <p>Contacts logged</p>
              <strong>{KPIS.contacts}</strong>
            </article>
            <article>
              <p>2027 touches</p>
              <strong>{KPIS.outreachTouches}</strong>
            </article>
          </div>
          <div className="filter-grid">
            <label>
              Likelihood
              <select value={likelihood} onChange={(event) => setLikelihood(event.target.value as typeof likelihood)}>
                <option value="all">All</option>
                <option value="easy">Easy</option>
                <option value="unrated">Not rated</option>
              </select>
            </label>
            <label>
              Status
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value as typeof statusFilter)}
              >
                <option value="all">All</option>
                {OUTREACH_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="stack">
            {rows.map((event) => {
              const edit = store.outreachOf(event.id);
              return (
                <article key={event.id} className="card">
                  <p className="kicker">{event.dateLabel}</p>
                  <h2>{event.name}</h2>
                  <div className="badge-row">
                    <LikelihoodBadge value={event.speaking.likelihood} />
                    {event.optional && <OptionalBadge />}
                    <span className="muted">{event.city}</span>
                  </div>
                  <label className="field">
                    Outreach status
                    <select
                      value={edit.status}
                      onChange={(change) =>
                        store.setOutreach(event.id as EventId, { status: change.target.value as OutreachStatus })
                      }
                    >
                      {OUTREACH_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>
                  <p className="prose">{event.speaking.selection}</p>
                  <p className="prose">
                    <strong>Pitch angle. </strong>
                    {event.speaking.pitchAngle}
                  </p>
                  <p className="prose">
                    <strong>Next step. </strong>
                    {event.speaking.nextStep}
                  </p>
                  <label className="field">
                    Notes
                    <textarea
                      rows={3}
                      value={edit.notes}
                      onChange={(change) => store.setOutreach(event.id, { notes: change.target.value })}
                      placeholder="Custom outreach notes"
                    />
                  </label>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {tab === "contacts" && (
        <section className="stack">
          <p className="prose">
            {KPIS.contacts} contacts · {KPIS.contactsWithEmail} with a direct email · {KPIS.publicPortals} public
            portals · {KPIS.warmIntros} warm intros.
          </p>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Contact</th>
                  <th>Role</th>
                  <th>Channel</th>
                  <th>History</th>
                </tr>
              </thead>
              <tbody>
                {CONTACTS.map((contact) => (
                  <tr key={contact.id}>
                    <td data-label="Date">{contact.dateLabel}</td>
                    <td data-label="Contact">
                      <strong>{contact.name}</strong>
                      <div className="muted">{contact.eventName}</div>
                    </td>
                    <td data-label="Role">{contact.orgRole}</td>
                    <td data-label="Channel">
                      <ChannelLink value={contact.channel} />
                    </td>
                    <td data-label="History">
                      {contact.history}
                      <div className="muted">{contact.notes}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "ledger" && (
        <section className="stack">
          <p className="prose">
            {LEDGER.length} ledger entries. 2027 speaking outreach touches: {KPIS.outreachTouches}. Latest entry:{" "}
            {LEDGER[LEDGER.length - 1]?.date}.
          </p>
          {LEDGER.map((entry) => (
            <article key={entry.id} className="card">
              <p className="kicker">
                {entry.date} · {entry.direction}
              </p>
              <h2>{entry.summary}</h2>
              <p className="prose">
                {entry.eventName} · {entry.party} · {entry.channel}
              </p>
              <p className="prose">{entry.outcome}</p>
              <p className="prose">
                <strong>Follow-up. </strong>
                {entry.followUp}
              </p>
              <label className="field">
                Notes
                <textarea
                  rows={2}
                  value={store.ledgerNotes(entry.id)}
                  onChange={(change) => store.setLedgerNotes(entry.id, change.target.value)}
                />
              </label>
            </article>
          ))}
        </section>
      )}

      {tab === "pitch" && (
        <section className="stack">
          <article className="card">
            <p className="kicker">{PITCH.draftNote}</p>
            <h2>{PITCH.heading}</h2>
            {PITCH.paragraphs.map((paragraph) => (
              <p key={paragraph} className="prose">
                {paragraph}
              </p>
            ))}
          </article>
          <article className="card">
            <h2>Proposed talks</h2>
            <ul className="plain-list">
              {PITCH.talks.map((talk) => (
                <li key={talk.title}>
                  <strong>{talk.title}</strong>
                  <span>{talk.detail}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="card">
            <h2>Short bio</h2>
            <p className="prose">{PITCH.shortBio}</p>
          </article>
          <article className="card">
            <h2>Supporting material</h2>
            <p className="prose">{PITCH.bookNote}</p>
            <p className="prose">{PITCH.siteNote}</p>
            <p>
              <a href={SITE.bookSite} target="_blank" rel="noreferrer">
                Principles of Expansion website
              </a>
            </p>
            <p>
              <a href={SITE.harvardSlides} target="_blank" rel="noreferrer">
                Harvard slides
              </a>
              {" · "}
              <a href={SITE.slidesPdf} target="_blank" rel="noreferrer">
                Slides PDF
              </a>
            </p>
            <p className="callout callout-warning">
              <span className="callout-label">ADFW video</span>
              {PITCH.videoNote}
            </p>
          </article>
        </section>
      )}
    </div>
  );
}
