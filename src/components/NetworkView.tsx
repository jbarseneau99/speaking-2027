import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import {
  EDGE_TYPE_LABEL,
  GRAPH_VERSIONS,
  LATEST_GRAPH_VERSION,
  NODE_KIND_LABEL,
  directedLabel,
  graphAtVersion,
  isChangedInVersion,
  type OppEdge,
  type OppEdgeType,
  type OppNode,
  type OppNodeKind,
  type OppViewMode,
} from "../graph";
import { useStore } from "../state";
import { useNarrowViewport } from "../viewport";

const Graph3D = lazy(() => import("./Graph3D").then((mod) => ({ default: mod.Graph3D })));

const VIEW_KEY = "jba2027.network.ui";

interface UiState {
  mode: OppViewMode;
  version: number;
  nodeKind: "all" | OppNodeKind;
  edgeType: "all" | OppEdgeType;
  query: string;
  selected: string;
}

const DEFAULT_UI: UiState = {
  mode: "list",
  version: LATEST_GRAPH_VERSION,
  nodeKind: "all",
  edgeType: "all",
  query: "",
  selected: "person:brant",
};

const NODE_KINDS = ["person", "org", "event", "place", "opportunity"] as const;
const EDGE_TYPES = ["relationship", "communication", "interest", "investment", "event"] as const;

function loadUi(): UiState {
  try {
    const raw = sessionStorage.getItem(VIEW_KEY) ?? sessionStorage.getItem("jba2027.opportunities.ui");
    if (!raw) return DEFAULT_UI;
    const parsed = JSON.parse(raw) as Partial<UiState>;
    return {
      mode: parsed.mode === "graph" ? "graph" : "list",
      version: typeof parsed.version === "number" ? parsed.version : LATEST_GRAPH_VERSION,
      nodeKind:
        parsed.nodeKind === "person" ||
        parsed.nodeKind === "org" ||
        parsed.nodeKind === "event" ||
        parsed.nodeKind === "place" ||
        parsed.nodeKind === "opportunity"
          ? parsed.nodeKind
          : "all",
      edgeType:
        parsed.edgeType === "relationship" ||
        parsed.edgeType === "communication" ||
        parsed.edgeType === "interest" ||
        parsed.edgeType === "investment" ||
        parsed.edgeType === "event"
          ? parsed.edgeType
          : "all",
      query: typeof parsed.query === "string" ? parsed.query : "",
      selected: typeof parsed.selected === "string" ? parsed.selected : "person:brant",
    };
  } catch {
    return DEFAULT_UI;
  }
}

function EdgeBlock({
  title,
  edges,
  nodes,
  onJump,
}: {
  title: string;
  edges: OppEdge[];
  nodes: OppNode[];
  onJump: (id: string) => void;
}) {
  if (edges.length === 0) return null;
  const grouped = (Object.keys(EDGE_TYPE_LABEL) as OppEdgeType[])
    .map((type) => ({ type, items: edges.filter((edge) => edge.type === type) }))
    .filter((group) => group.items.length > 0);

  return (
    <section className="edge-block">
      <h3>{title}</h3>
      {grouped.map((group) => (
        <div key={group.type} className="edge-group">
          <p className="kicker">{EDGE_TYPE_LABEL[group.type]}</p>
          <ul className="plain-list">
            {group.items.map((edge) => {
              const otherId = title.startsWith("Outgoing") ? edge.to : edge.from;
              const other = nodes.find((node) => node.id === otherId);
              return (
                <li key={edge.id}>
                  <button type="button" className="linkish" onClick={() => other && onJump(other.id)}>
                    <strong>{directedLabel(edge, nodes)}</strong>
                    <span>
                      {edge.label}
                      {edge.date ? ` · ${edge.date}` : ""}
                    </span>
                    <span>{edge.summary}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}

function Inspector({
  node,
  nodes,
  edges,
  version,
  onJump,
  onClose,
}: {
  node: OppNode;
  nodes: OppNode[];
  edges: OppEdge[];
  version: number;
  onJump: (id: string) => void;
  onClose?: () => void;
}) {
  const store = useStore();
  const outgoing = edges.filter((edge) => edge.from === node.id);
  const incoming = edges.filter((edge) => edge.to === node.id);
  const changed = isChangedInVersion(node, version);

  return (
    <section className="card graph-detail" id="opp-detail">
      <div className="inspector-head">
        <p className="kicker">
          {NODE_KIND_LABEL[node.kind]} · {node.role}
        </p>
        {onClose && (
          <button type="button" className="inspector-close" onClick={onClose} aria-label="Close node inspector">
            Close
          </button>
        )}
      </div>
      <h2>{node.label}</h2>
      {changed && <span className="badge badge-easy">Changed in v{version}</span>}
      <p className="prose">{node.summary}</p>
      <p className="muted">
        Introduced in v{node.introducedInVersion} · updated in v{node.updatedInVersion} · recorded {node.recordedAt}
      </p>
      <EdgeBlock title="Outgoing (→)" edges={outgoing} nodes={nodes} onJump={onJump} />
      <EdgeBlock title="Incoming (←)" edges={incoming} nodes={nodes} onJump={onJump} />
      {outgoing.length === 0 && incoming.length === 0 && <p className="muted">No connected edges in this filter.</p>}
      <label className="field">
        Opportunity note
        <textarea
          rows={3}
          value={store.opportunityNote(node.id)}
          onChange={(event) => store.setOpportunityNote(node.id, event.target.value)}
          placeholder="Private note for this node"
        />
      </label>
      <label className="field">
        Opportunity link
        <input
          value={store.opportunityLink(node.id)}
          onChange={(event) => store.setOpportunityLink(node.id, event.target.value)}
          placeholder="https://"
        />
      </label>
    </section>
  );
}

export function NetworkView() {
  const store = useStore();
  const narrow = useNarrowViewport();
  const [ui, setUi] = useState<UiState>(() => {
    const saved = loadUi();
    return { ...saved, version: store.graphVersion || saved.version };
  });
  const [resetToken, setResetToken] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [hintVersion, setHintVersion] = useState<number | null>(null);
  const [graphInspectorOpen, setGraphInspectorOpen] = useState(false);

  const snapshot = useMemo(() => graphAtVersion(ui.version), [ui.version]);
  const hint = hintVersion ? graphAtVersion(hintVersion).version : snapshot.version;
  const activeFilterCount = (ui.nodeKind !== "all" ? 1 : 0) + (ui.edgeType !== "all" ? 1 : 0);

  useEffect(() => {
    sessionStorage.setItem(VIEW_KEY, JSON.stringify(ui));
  }, [ui]);

  useEffect(() => {
    store.setGraphVersion(ui.version);
  }, [ui.version, store.setGraphVersion]);

  const kindQueryNodes = useMemo(() => {
    const q = ui.query.trim().toLowerCase();
    return snapshot.nodes.filter((node) => {
      if (ui.nodeKind !== "all" && node.kind !== ui.nodeKind) return false;
      if (q && !`${node.label} ${node.role} ${node.summary}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [snapshot.nodes, ui.nodeKind, ui.query]);

  const kindQueryIds = useMemo(() => new Set(kindQueryNodes.map((node) => node.id)), [kindQueryNodes]);

  const visibleEdges = useMemo(() => {
    return snapshot.edges.filter((edge) => {
      if (ui.edgeType !== "all" && edge.type !== ui.edgeType) return false;
      return kindQueryIds.has(edge.from) && kindQueryIds.has(edge.to);
    });
  }, [snapshot.edges, ui.edgeType, kindQueryIds]);

  const visibleNodes = useMemo(() => {
    if (ui.edgeType === "all") return kindQueryNodes;
    const linked = new Set<string>();
    for (const edge of visibleEdges) {
      linked.add(edge.from);
      linked.add(edge.to);
    }
    return kindQueryNodes.filter((node) => linked.has(node.id));
  }, [kindQueryNodes, ui.edgeType, visibleEdges]);

  const selected = visibleNodes.find((node) => node.id === ui.selected) ?? visibleNodes[0] ?? null;

  const highlightIds = useMemo(() => {
    const ids = new Set<string>();
    for (const node of snapshot.nodes) {
      if (isChangedInVersion(node, ui.version)) ids.add(node.id);
    }
    for (const edge of snapshot.edges) {
      if (isChangedInVersion(edge, ui.version)) ids.add(edge.id);
    }
    return ids;
  }, [snapshot, ui.version]);

  const jump = useCallback((id: string) => {
    setUi((current) => {
      const nextSnapshot = graphAtVersion(current.version);
      const node = nextSnapshot.nodes.find((item) => item.id === id);
      const keepsEdge =
        current.edgeType === "all" ||
        nextSnapshot.edges.some((edge) => edge.type === current.edgeType && (edge.from === id || edge.to === id));
      return {
        ...current,
        selected: id,
        query: "",
        nodeKind: node && current.nodeKind !== "all" && node.kind !== current.nodeKind ? "all" : current.nodeKind,
        edgeType: keepsEdge ? current.edgeType : "all",
      };
    });
    setGraphInspectorOpen(true);
  }, []);

  const selectFromGraph = useCallback(
    (id: string) => {
      jump(id);
    },
    [jump],
  );

  const inspectorEdges = selected
    ? snapshot.edges.filter((edge) => {
        if (ui.edgeType !== "all" && edge.type !== ui.edgeType) return false;
        return edge.from === selected.id || edge.to === selected.id;
      })
    : [];

  const showGraphInspector = ui.mode === "graph" && graphInspectorOpen && selected;
  const showListInspector = ui.mode === "list" && selected;

  return (
    <div className="network-panel">
      <div className="network-toolbar">
        <div className="seg-toggle" role="tablist" aria-label="Network views">
          <button
            type="button"
            role="tab"
            aria-selected={ui.mode === "list"}
            className={ui.mode === "list" ? "on" : ""}
            onClick={() => setUi((current) => ({ ...current, mode: "list" }))}
          >
            List
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={ui.mode === "graph"}
            className={ui.mode === "graph" ? "on" : ""}
            onClick={() => setUi((current) => ({ ...current, mode: "graph" }))}
          >
            3D Graph
          </button>
        </div>

        <div
          className="version-pills"
          role="tablist"
          aria-label="Graph versions"
          onMouseLeave={() => setHintVersion(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHintVersion(null);
          }}
        >
          {GRAPH_VERSIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={ui.version === item.version}
              className={ui.version === item.version ? "on" : ""}
              title={`${item.id} · ${item.timestampEt}. ${item.summary}`}
              onMouseEnter={() => setHintVersion(item.version)}
              onFocus={() => setHintVersion(item.version)}
              onClick={() => setUi((current) => ({ ...current, version: item.version }))}
            >
              {item.id}
            </button>
          ))}
        </div>

        <label className="network-search">
          <span className="sr-only">Search nodes</span>
          <input
            value={ui.query}
            onChange={(event) => setUi((current) => ({ ...current, query: event.target.value }))}
            placeholder="Search"
          />
        </label>

        <button
          type="button"
          className={`filters-toggle${filtersOpen || activeFilterCount > 0 ? " on" : ""}`}
          aria-expanded={filtersOpen}
          aria-controls="network-filters"
          onClick={() => setFiltersOpen((open) => !open)}
        >
          Filters
          {activeFilterCount > 0 && <span className="filter-badge">{activeFilterCount}</span>}
        </button>
      </div>

      {hintVersion && (
        <p className="version-caption">
          {hint.id} · {hint.timestampEt}. {hint.summary}
        </p>
      )}

      {filtersOpen && (
        <div className="network-filters" id="network-filters">
          <div className="chip-row" aria-label="Node type">
            <button
              type="button"
              className={ui.nodeKind === "all" ? "chip on" : "chip"}
              onClick={() => setUi((current) => ({ ...current, nodeKind: "all" }))}
            >
              All nodes
            </button>
            {NODE_KINDS.map((kind) => (
              <button
                key={kind}
                type="button"
                className={ui.nodeKind === kind ? "chip on" : "chip"}
                onClick={() =>
                  setUi((current) => ({ ...current, nodeKind: current.nodeKind === kind ? "all" : kind }))
                }
              >
                {NODE_KIND_LABEL[kind]}
              </button>
            ))}
          </div>
          <div className="chip-row" aria-label="Edge type">
            <button
              type="button"
              className={ui.edgeType === "all" ? "chip on" : "chip"}
              onClick={() => setUi((current) => ({ ...current, edgeType: "all" }))}
            >
              All edges
            </button>
            {EDGE_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                className={ui.edgeType === type ? "chip on" : "chip"}
                onClick={() =>
                  setUi((current) => ({ ...current, edgeType: current.edgeType === type ? "all" : type }))
                }
              >
                {EDGE_TYPE_LABEL[type]}
              </button>
            ))}
          </div>
        </div>
      )}

      {ui.mode === "list" && (
        <div className="network-stage graph-layout">
          <ul className="node-list">
            {visibleNodes.map((node) => (
              <li key={node.id}>
                <button
                  type="button"
                  className={`${selected?.id === node.id ? "on" : ""}${isChangedInVersion(node, ui.version) ? " changed" : ""}`}
                  onClick={() => jump(node.id)}
                >
                  <small>
                    {NODE_KIND_LABEL[node.kind]} · {node.kind}
                  </small>
                  <strong>{node.label}</strong>
                  <span>{node.role}</span>
                </button>
              </li>
            ))}
            {visibleNodes.length === 0 && <li className="muted">No matching nodes.</li>}
          </ul>
          {showListInspector && selected && (
            <Inspector
              node={selected}
              nodes={snapshot.nodes}
              edges={inspectorEdges}
              version={ui.version}
              onJump={jump}
            />
          )}
        </div>
      )}

      {ui.mode === "graph" && (
        <div className={`network-stage graph3d-layout${narrow ? " is-narrow" : ""}${showGraphInspector ? " has-inspector" : ""}`}>
          <section className="graph3d-card">
            <button
              type="button"
              className="graph3d-reset"
              onClick={() => setResetToken((value) => value + 1)}
            >
              Reset view
            </button>
            <Suspense fallback={<div className="graph3d-fallback">Loading the 3D graph…</div>}>
              <Graph3D
                nodes={visibleNodes}
                edges={visibleEdges}
                selectedId={selected?.id ?? null}
                highlightIds={highlightIds}
                onSelect={selectFromGraph}
                resetToken={resetToken}
              />
            </Suspense>
            <div className="graph3d-legend">
              <span>
                <i className="swatch swatch-person" /> People
              </span>
              <span>
                <i className="swatch swatch-org" /> Companies
              </span>
              <span>
                <i className="swatch swatch-eventnode" /> Events
              </span>
              <span>
                <i className="swatch swatch-place" /> Places
              </span>
              <span>
                <i className="swatch swatch-opportunity" /> Opportunities
              </span>
              <span>Arrows show source → target</span>
            </div>
          </section>
          {showGraphInspector && selected && (
            <Inspector
              node={selected}
              nodes={snapshot.nodes}
              edges={inspectorEdges}
              version={ui.version}
              onJump={jump}
              onClose={() => setGraphInspectorOpen(false)}
            />
          )}
        </div>
      )}
    </div>
  );
}
