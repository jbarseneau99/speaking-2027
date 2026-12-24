import type { CostKind, Likelihood } from "../types";

export function LikelihoodBadge({ value }: { value: Likelihood }) {
  if (value === "Easy") return <span className="badge badge-easy">Easy</span>;
  return <span className="badge badge-waiting">Not rated</span>;
}

export function OptionalBadge() {
  return <span className="badge badge-optional">Optional</span>;
}

export function StatusBadge({ status }: { status: string }) {
  const key = status.toLowerCase().replace(/\s+/g, "-");
  const cls =
    key === "done" || key === "confirmed" || key === "actual"
      ? "badge-confirmed"
      : key === "waiting" || key === "unconfirmed"
        ? "badge-waiting"
        : key === "in-progress" || key === "outreach-sent" || key === "in-discussion"
          ? "badge-in-progress"
          : "badge-pending";
  return <span className={`badge ${cls}`}>{status}</span>;
}

export function CostBadge({ kind }: { kind: CostKind }) {
  if (kind === "actual") return <span className="cost-pill cost-actual">Actual</span>;
  if (kind === "estimate") return <span className="cost-pill cost-estimate">Estimate</span>;
  if (kind === "unpublished") return <span className="cost-pill cost-tbd">Unpublished / TBD</span>;
  if (kind === "invitation") return <span className="cost-pill cost-tbd">Invitation-only</span>;
  return <span className="cost-pill">None</span>;
}

export function ChannelLink({ value }: { value: string }) {
  if (!value) return <span className="muted">—</span>;
  if (value.startsWith("http")) {
    return (
      <a href={value} target="_blank" rel="noreferrer">
        {value.replace(/^https?:\/\//, "")}
      </a>
    );
  }
  return <span>{value}</span>;
}
