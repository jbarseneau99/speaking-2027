import { CHECKLIST } from "../data";
import { useStore } from "../state";
import { StatusBadge } from "./ui";

export function ChecklistView() {
  const store = useStore();
  const groups = [...new Set(CHECKLIST.map((item) => item.group))];

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="kicker">Travel, booking, and speaking</p>
        <h1>Checklist</h1>
        <p>
          {store.doneCount} of {CHECKLIST.length} marked done. Ticks stay in this browser. Reset to defaults is in the
          bar above.
        </p>
      </header>

      {groups.map((group) => (
        <section key={group} className="card">
          <h2>{group}</h2>
          <ul className="check-list">
            {CHECKLIST.filter((item) => item.group === group).map((item) => {
              const status = store.checkStatus(item.id);
              return (
                <li key={item.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={status === "done"}
                      onChange={() => store.toggleCheck(item.id)}
                    />
                    <span>
                      <strong>{item.title}</strong>
                      <em>{item.detail}</em>
                    </span>
                  </label>
                  <StatusBadge status={status === "done" ? "Done" : item.status === "waiting" ? "Waiting" : "Open"} />
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
