import { Chrome } from "./components/Chrome";
import { PersistBar } from "./components/PersistBar";
import { BudgetView } from "./components/BudgetView";
import { ChecklistView } from "./components/ChecklistView";
import { EventsView } from "./components/EventsView";
import { NetworkView } from "./components/NetworkView";
import { SpeakingView } from "./components/SpeakingView";
import { SummaryView } from "./components/SummaryView";
import { TimelineView } from "./components/TimelineView";
import { NavProvider, useNav } from "./nav";
import { StoreProvider } from "./state";
import { ViewportSync } from "./viewport";

function Panels() {
  const { view } = useNav();
  return (
    <main id="content" className="wrap">
      <div id={`panel-${view}`} role="tabpanel" aria-labelledby={`tab-${view}`} className="panel-fade">
        {view === "summary" && <SummaryView />}
        {view === "timeline" && <TimelineView />}
        {view === "events" && <EventsView />}
        {view === "speaking" && <SpeakingView />}
        {view === "network" && <NetworkView />}
        {view === "budget" && <BudgetView />}
        {view === "checklist" && <ChecklistView />}
      </div>
    </main>
  );
}

function Shell() {
  const { view } = useNav();
  const network = view === "network";

  return (
    <div className={`page${network ? " page-network" : ""}`}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Chrome />
      {!network && <PersistBar />}
      <Panels />
      <footer className="footer wrap">
        <p>J. Brant Arseneau · 2027 Global Speaking & Events</p>
        <p>
          Notes, outreach edits, and checklist ticks stay in this browser. Booking references, ticket numbers, receipt
          IDs, phone numbers, and personal email addresses are left off this page on purpose.
        </p>
        {network && <PersistBar variant="footer" />}
      </footer>
    </div>
  );
}

export function App() {
  return (
    <NavProvider>
      <ViewportSync />
      <StoreProvider>
        <Shell />
      </StoreProvider>
    </NavProvider>
  );
}
