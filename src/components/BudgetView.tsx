import { EVENTS, KPIS, SHOW_SUPPORT, SUPPORT_LINES, money } from "../data";
import { OptionalBadge } from "./ui";

const CATEGORIES = [
  { id: "outbound", label: "Outbound", value: KPIS.outbound, color: "#8d6840" },
  { id: "inbound", label: "Return", value: KPIS.inbound, color: "#9c4a32" },
  { id: "hotels", label: "Hotel", value: KPIS.hotels, color: "#24543c" },
  { id: "fees", label: "Fees", value: KPIS.fees, color: "#c6a36a" },
];

export function BudgetView() {
  const maxEvent = Math.max(...EVENTS.map((event) => event.budget.total));
  const catTotal = CATEGORIES.reduce((sum, item) => sum + item.value, 0);
  const budgetName = SHOW_SUPPORT ? "Category 1" : "Budget";

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">
          {SHOW_SUPPORT ? "Category 1 · Brant · December 20, 2026" : "Brant · December 20, 2026"}
        </p>
        <h1>2027 events budget</h1>
        <p>
          Green is actual. Yellow is estimate. {budgetName} total {money(KPIS.category1)}. Confirmed actuals{" "}
          {money(KPIS.actuals)}.
          {SHOW_SUPPORT
            ? ` Lean support midpoint brings the combined total to ${money(KPIS.leanCombined)}.`
            : null}
        </p>
      </header>

      <section className={SHOW_SUPPORT ? "stats" : "stats stats-3"}>
        <article>
          <p>{budgetName}</p>
          <strong>{money(KPIS.category1)}</strong>
          <span>18 flights, 9 hotels, fees</span>
        </article>
        <article>
          <p>Actuals</p>
          <strong>{money(KPIS.actuals)}</strong>
          <span>Green cells</span>
        </article>
        <article>
          <p>Estimates</p>
          <strong>{money(KPIS.estimates)}</strong>
          <span>Yellow cells</span>
        </article>
        {SHOW_SUPPORT && (
          <article>
            <p>Lean midpoint</p>
            <strong>{money(KPIS.leanCombined)}</strong>
            <span>
              Category 1 + lean support {money(KPIS.leanMid)}
            </span>
          </article>
        )}
      </section>

      <section className="card">
        <h2>By event</h2>
        <div className="bar-chart" role="img" aria-label="Budget by event">
          {EVENTS.map((event) => (
            <div key={event.id} className="bar-row">
              <span>
                <small>{event.dateLabel}</small>
                {event.short}
                {event.optional && <OptionalBadge />}
              </span>
              <div className="bar-track">
                <i
                  className="bar-actual"
                  style={{ width: `${(event.budget.actual / maxEvent) * 100}%` }}
                />
                <i
                  className="bar-estimate"
                  style={{ width: `${(event.budget.estimate / maxEvent) * 100}%` }}
                />
              </div>
              <strong>{money(event.budget.total)}</strong>
            </div>
          ))}
        </div>
        <p className="legend">
          <span>
            <i className="swatch swatch-actual" /> Actual
          </span>
          <span>
            <i className="swatch swatch-estimate" /> Estimate
          </span>
        </p>
      </section>

      <section className="card">
        <h2>By category</h2>
        <svg className="cat-svg" viewBox="0 0 640 180" role="img" aria-label="Budget by category">
          {CATEGORIES.map((item, index) => {
            const width = (item.value / catTotal) * 560;
            const x = CATEGORIES.slice(0, index).reduce((sum, prev) => sum + (prev.value / catTotal) * 560, 40);
            return (
              <g key={item.id}>
                <rect x={x} y="36" width={Math.max(width, 2)} height="48" fill={item.color} rx="6" />
                <text x={x + 4} y="110" fill="#3a332c" fontSize="13">
                  {item.label}
                </text>
                <text x={x + 4} y="130" fill="#1c1916" fontSize="14" fontWeight="600">
                  {money(item.value)}
                </text>
              </g>
            );
          })}
        </svg>
      </section>

      <section className="card">
        <h2>Event table</h2>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Outbound</th>
                <th>Return</th>
                <th>Hotel</th>
                <th>Fees</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {EVENTS.map((event) => (
                <tr key={event.id}>
                  <td data-label="Event">
                    <small>{event.dateLabel}</small>
                    <div>{event.short}</div>
                    {event.optional && <OptionalBadge />}
                  </td>
                  <td data-label="Outbound" className={`kind-${event.budget.outbound.kind}`}>
                    {money(event.budget.outbound.amount ?? 0)}
                  </td>
                  <td data-label="Return" className={`kind-${event.budget.inbound.kind}`}>
                    {money(event.budget.inbound.amount ?? 0)}
                  </td>
                  <td data-label="Hotel" className={`kind-${event.budget.hotel.kind}`}>
                    {money(event.budget.hotel.amount ?? 0)}
                  </td>
                  <td data-label="Fees" className={`kind-${event.budget.fees.kind}`}>
                    {event.id === "davos"
                      ? "Excluded"
                      : event.id === "sunvalley"
                        ? "Invitation-only"
                        : event.id === "miami"
                          ? "US$0.00 · shared membership"
                          : money(event.budget.fees.amount ?? 0)}
                  </td>
                  <td data-label="Total">{money(event.budget.total)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td data-label="Event">{budgetName} total</td>
                <td data-label="Outbound">{money(KPIS.outbound)}</td>
                <td data-label="Return">{money(KPIS.inbound)}</td>
                <td data-label="Hotel">{money(KPIS.hotels)}</td>
                <td data-label="Fees">{money(KPIS.fees)}</td>
                <td data-label="Total">{money(KPIS.category1)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className="callout callout-warning">
          <span className="callout-label">Fees left out of the total</span>
          Davos fees are excluded. Sun Valley is invitation-only. FII PRIORITY Miami
          shows US$0.00 incremental fees because the US$17,250.00 FII Institute annual membership is budgeted once on
          FII10 Riyadh.
        </p>
        <p className="prose">
          {SHOW_SUPPORT ? "Category 1 covers" : "The budget covers"} 9 events, 18 flights, and 9 hotel stays. Excluding
          optional Sun Valley, the book is 8 events, 16 flights, and 8 stays, with{" "}
          {SHOW_SUPPORT ? "Category 1" : "the budget"} at {money(KPIS.category1 - 3250)}.
        </p>
      </section>

      {SHOW_SUPPORT && (
        <section className="card">
          <h2>Category 2 · lean support</h2>
          <p className="prose">
            Lean local and remote support midpoint {money(KPIS.leanMid)} (low {money(KPIS.leanLow)}, high{" "}
            {money(KPIS.leanHigh)}). Full support including optional travel midpoint {money(KPIS.fullSupportMid)}.
          </p>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Line</th>
                  <th>Low</th>
                  <th>High</th>
                  <th>Midpoint</th>
                </tr>
              </thead>
              <tbody>
                {SUPPORT_LINES.map((line) => (
                  <tr key={line.item}>
                    <td data-label="Line">
                      {line.item}
                      <div className="muted">{line.notes}</div>
                    </td>
                    <td data-label="Low" className="kind-estimate">
                      {money(line.low)}
                    </td>
                    <td data-label="High" className="kind-estimate">
                      {money(line.high)}
                    </td>
                    <td data-label="Midpoint" className="kind-estimate">
                      {money(line.midpoint)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
