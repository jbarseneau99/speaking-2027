import { useRef, useState } from "react";
import { useStore } from "../state";

export function PersistBar({ variant = "bar" }: { variant?: "bar" | "footer" }) {
  const store = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  const exportJson = () => {
    const blob = new Blob([store.exportJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "jba-2027-speaking-events.json";
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Exported the saved notes, outreach edits, checklist, and versioned network graph.");
  };

  const reset = () => {
    if (!window.confirm("Reset checklist ticks, outreach edits, and notes to the defaults?")) return;
    store.reset();
    setMessage("Restored the defaults.");
  };

  return (
    <div className={variant === "footer" ? "persist-bar persist-footer" : "persist-bar wrap"}>
      {variant === "footer" && <span className="persist-label">Saved data</span>}
      <button type="button" className="btn btn-ghost" onClick={exportJson}>
        Export JSON
      </button>
      <button type="button" className="btn btn-ghost" onClick={() => fileRef.current?.click()}>
        Import JSON
      </button>
      <button type="button" className="btn btn-ghost" onClick={reset}>
        Reset to defaults
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        hidden
        onChange={async (event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (!file) return;
          const result = store.importJson(await file.text());
          setMessage(result.ok ? "Imported the saved page state." : result.error);
        }}
      />
      {message && <p className="persist-msg">{message}</p>}
    </div>
  );
}
