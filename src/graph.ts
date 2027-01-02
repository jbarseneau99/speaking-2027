import { ADFW_2026, CONTACTS, EVENTS, LEDGER, PITCH } from "./data";
import type { EventId } from "./types";

export const GRAPH_SCHEMA_VERSION = 1;
export const LATEST_GRAPH_VERSION = 9;

export type OppNodeKind = "person" | "org" | "event" | "place" | "opportunity";
export type OppEdgeType = "relationship" | "communication" | "interest" | "investment" | "event";
export type OppViewMode = "list" | "graph";

export interface GraphVersionRecord {
  version: number;
  id: string;
  timestamp: string;
  timestampEt: string;
  summary: string;
}

export interface OppNode {
  id: string;
  kind: OppNodeKind;
  label: string;
  role: string;
  summary: string;
  eventIds: EventId[];
  introducedInVersion: number;
  updatedInVersion: number;
  effectiveDate: string;
  recordedAt: string;
}

export interface OppEdge {
  id: string;
  type: OppEdgeType;
  from: string;
  to: string;
  source: string;
  target: string;
  label: string;
  summary: string;
  date?: string;
  direction: "directed";
  introducedInVersion: number;
  updatedInVersion: number;
  effectiveDate: string;
  recordedAt: string;
}

export interface GraphSnapshot {
  schemaVersion: number;
  graphVersion: number;
  version: GraphVersionRecord;
  nodes: OppNode[];
  edges: OppEdge[];
}

export const GRAPH_VERSIONS: GraphVersionRecord[] = [
  {
    version: 1,
    id: "v1",
    timestamp: "2026-12-14T09:00:00-05:00",
    timestampEt: "Dec 14, 2026, 9:00 AM ET",
    summary: "Baseline 2027 schedule, host organizations, Mach33 deep-tech investments, and speaking opportunity nodes.",
  },
  {
    version: 2,
    id: "v2",
    timestamp: "2026-12-20T18:00:00-05:00",
    timestampEt: "Dec 20, 2026, 6:00 PM ET",
    summary: "Speaking outreach, pitch, contacts, communication ledger, and the outbound Waldorf Astoria Milken-room email.",
  },
  {
    version: 3,
    id: "v3",
    timestamp: "2026-12-20T22:52:00-05:00",
    timestampEt: "Dec 20, 2026, 10:52 PM ET",
    summary: "Renee Wang replied, copied Alex Azcona, and the Milken speaking-and-room opportunity moved to waiting on that follow-up.",
  },
  {
    version: 4,
    id: "v4",
    timestamp: "2026-12-23T18:00:00-05:00",
    timestampEt: "Dec 23, 2026, 6:00 PM ET",
    summary:
      "Milken hotel booked at Cameo Beverly Hills, LXR Hotels & Resorts, May 1–6, 2027. Waldorf Astoria Beverly Hills is booked out by Milken Institute.",
  },
  {
    version: 5,
    id: "v5",
    timestamp: "2026-12-24T08:00:00-05:00",
    timestampEt: "Dec 24, 2026, 8:00 AM ET",
    summary:
      "FII PRIORITY Miami 2027 added in Miami Beach. Membership and session enquiry sent Dec 24, 2026 to FII Institute covering Miami and Riyadh.",
  },
  {
    version: 6,
    id: "v6",
    timestamp: "2026-12-24T12:00:00-05:00",
    timestampEt: "Dec 24, 2026, 12:00 PM ET",
    summary:
      "FII Institute Membership Team replied Dec 24, 2026. Miami and FII10 moved to In discussion after the speaker bio was sent.",
  },
  {
    version: 7,
    id: "v7",
    timestamp: "2026-12-24T18:00:00-05:00",
    timestampEt: "Dec 24, 2026, 6:00 PM ET",
    summary:
      "Milken outbound booked: Air Canada AC 787, Sat May 1, 2027, Toronto Pearson to Los Angeles. Business Class Standard. Return not booked.",
  },
  {
    version: 8,
    id: "v8",
    timestamp: "2026-12-27T15:00:00-05:00",
    timestampEt: "Dec 27, 2026, 3:00 PM ET",
    summary:
      "Milken fee recorded as a US$35,000 estimate. Davos, Milken, and SuperReturn speaking outreach moved forward. Davos and Milken returns planned and still not booked. FII Program team has the speaker bio.",
  },
  {
    version: 9,
    id: "v9",
    timestamp: "2027-01-02T12:00:00-05:00",
    timestampEt: "Jan 2, 2027, 12:00 PM ET",
    summary:
      "Davos return booked: Air Canada AC 881, Fri Jan 22, 2027, Zurich to Toronto. Nonstop, Boeing 787-9, Premium Economy Latitude. Milken return still not booked.",
  },
];

const V1 = {
  introducedInVersion: 1,
  updatedInVersion: 1,
  effectiveDate: "2026-12-14",
  recordedAt: "2026-12-14T09:00:00-05:00",
};
const V2 = {
  introducedInVersion: 2,
  updatedInVersion: 2,
  effectiveDate: "2026-12-20",
  recordedAt: "2026-12-20T18:00:00-05:00",
};
const V3 = {
  introducedInVersion: 3,
  updatedInVersion: 3,
  effectiveDate: "2026-12-20",
  recordedAt: "2026-12-20T22:52:00-05:00",
};
const V4 = {
  introducedInVersion: 4,
  updatedInVersion: 4,
  effectiveDate: "2026-12-23",
  recordedAt: "2026-12-23T18:00:00-05:00",
};
const V5 = {
  introducedInVersion: 5,
  updatedInVersion: 5,
  effectiveDate: "2026-12-24",
  recordedAt: "2026-12-24T08:00:00-05:00",
};
const V6 = {
  introducedInVersion: 6,
  updatedInVersion: 6,
  effectiveDate: "2026-12-24",
  recordedAt: "2026-12-24T12:00:00-05:00",
};
const V7 = {
  introducedInVersion: 7,
  updatedInVersion: 7,
  effectiveDate: "2026-12-24",
  recordedAt: "2026-12-24T18:00:00-05:00",
};
const V8 = {
  introducedInVersion: 8,
  updatedInVersion: 8,
  effectiveDate: "2026-12-27",
  recordedAt: "2026-12-27T15:00:00-05:00",
};
const V9 = {
  introducedInVersion: 9,
  updatedInVersion: 9,
  effectiveDate: "2027-01-02",
  recordedAt: "2027-01-02T12:00:00-05:00",
};

function node(
  partial: Omit<OppNode, "introducedInVersion" | "updatedInVersion" | "effectiveDate" | "recordedAt">,
  stamp: typeof V1,
): OppNode {
  return { ...partial, ...stamp };
}

function edge(
  partial: Omit<OppEdge, "source" | "target" | "direction" | "introducedInVersion" | "updatedInVersion" | "effectiveDate" | "recordedAt">,
  stamp: typeof V1,
): OppEdge {
  return {
    ...partial,
    source: partial.from,
    target: partial.to,
    direction: "directed",
    ...stamp,
  };
}

const BASELINE_EVENTS = EVENTS.filter((event) => event.id !== "miami");
const EVENT_IDS = BASELINE_EVENTS.map((event) => event.id);
const GRAPH_V2_CONTACTS = CONTACTS.filter(
  (contact) => !["c-chamath", "c-michaela", "c-fii-miami-mem"].includes(contact.id),
);
const GRAPH_V2_LEDGER = LEDGER.filter(
  (entry) =>
    ![
      "l-fii-outreach",
      "l-fii-reply",
      "l-fii-bio",
      "l-sr-enquiry",
      "l-milken-enquiry",
      "l-davos-out-24",
      "l-davos-out-25",
      "l-davos-replies-25",
      "l-fii-program-27",
    ].includes(entry.id),
);

export const OPP_NODES: OppNode[] = [
  node(
    {
      id: "person:brant",
      kind: "person",
      label: "J. Brant Arseneau",
      role: "Principal",
      summary:
        "Co-founder, Chairman and Chief Investment Officer of Mach33 Financial Group. Author of The Principles of Expansion. Based in Toronto.",
      eventIds: [...EVENT_IDS, "adfw-2026"],
    },
    V1,
  ),
  node(
    {
      id: "person:aaron-burnett",
      kind: "person",
      label: "Aaron Burnett",
      role: "Co-author",
      summary: "Named co-author of The Principles of Expansion with J. Brant Arseneau.",
      eventIds: [],
    },
    V1,
  ),
  node(
    {
      id: "org:mach33",
      kind: "org",
      label: "Mach33 Financial Group",
      role: "Company",
      summary: "Deep-tech investment firm. Outlook recorded in the pitch: we invest in what we can build.",
      eventIds: ["adfw", "adfw-2026"],
    },
    V1,
  ),
  node(
    {
      id: "org:principles",
      kind: "org",
      label: "Principles of Expansion",
      role: "Book",
      summary: PITCH.bookNote,
      eventIds: [],
    },
    V1,
  ),
  node(
    {
      id: "org:spacex",
      kind: "org",
      label: "SpaceX",
      role: "Deep-tech investment",
      summary: "Named in this working book as a Mach33 Financial Group deep-tech investment. Public investor listings also associate Mach33 with SpaceX.",
      eventIds: [],
    },
    V1,
  ),
  node(
    {
      id: "org:neuralink",
      kind: "org",
      label: "Neuralink",
      role: "Deep-tech investment",
      summary: "Named in this working book as a Mach33 Financial Group deep-tech investment.",
      eventIds: [],
    },
    V1,
  ),
  node(
    {
      id: "org:apptronik",
      kind: "org",
      label: "Apptronik",
      role: "Deep-tech investment",
      summary: "Named in this working book as a Mach33 Financial Group deep-tech investment. Public investor listings also associate Mach33 with Apptronik.",
      eventIds: [],
    },
    V1,
  ),
  node(
    {
      id: "org:sanctuary",
      kind: "org",
      label: "Sanctuary AI",
      role: "Deep-tech investment",
      summary: "Named in this working book as a Mach33 Financial Group deep-tech investment.",
      eventIds: [],
    },
    V1,
  ),
  node(
    {
      id: "org:anthropic",
      kind: "org",
      label: "Anthropic",
      role: "Deep-tech investment",
      summary: "Named in this working book as a Mach33 Financial Group deep-tech investment.",
      eventIds: [],
    },
    V1,
  ),
  node(
    {
      id: "org:wef",
      kind: "org",
      label: "World Economic Forum",
      role: "Organizer",
      summary: "Hosts the Davos Annual Meeting. Official programme is invitation-only.",
      eventIds: ["davos"],
    },
    V1,
  ),
  node(
    {
      id: "org:milken",
      kind: "org",
      label: "Milken Institute",
      role: "Organizer",
      summary: "Curates the Global Conference in Beverly Hills.",
      eventIds: ["milken"],
    },
    V1,
  ),
  node(
    {
      id: "org:liquidity",
      kind: "org",
      label: "Liquidity Summit",
      role: "Summit",
      summary: "Liquidity Summit, presented by All-In, in Yountville.",
      eventIds: ["liquidity"],
    },
    V1,
  ),
  node(
    {
      id: "org:informa",
      kind: "org",
      label: "Informa / SuperReturn",
      role: "Organizer",
      summary: "Informa Connect curates SuperReturn International in Berlin.",
      eventIds: ["superreturn"],
    },
    V1,
  ),
  node(
    {
      id: "org:allen",
      kind: "org",
      label: "Allen & Company",
      role: "Organizer",
      summary: "Invite-only Sun Valley Conference. No published website or organizer contact.",
      eventIds: ["sunvalley"],
    },
    V1,
  ),
  node(
    {
      id: "org:allin",
      kind: "org",
      label: "All-In Summit",
      role: "Summit",
      summary: "All-In Summit in Los Angeles, presented by All-In. Also presents Liquidity Summit.",
      eventIds: ["liquidity", "allin"],
    },
    V1,
  ),
  node(
    {
      id: "org:fii",
      kind: "org",
      label: "Future Investment Initiative Institute",
      role: "Organizer",
      summary: "FII Institute. FII10 is scheduled for Riyadh, Oct 25–28, 2027.",
      eventIds: ["fii"],
    },
    V1,
  ),
  node(
    {
      id: "org:adfw",
      kind: "org",
      label: "ADFW",
      role: "Organizer",
      summary: "Abu Dhabi Finance Week speaker programme.",
      eventIds: ["adfw", "adfw-2026"],
    },
    V1,
  ),
  node(
    {
      id: "org:adgm",
      kind: "org",
      label: "ADGM / ADFW",
      role: "Gulf network",
      summary: "Named in the FII10 notes as a possible Gulf intro route alongside ADFW and Hub71.",
      eventIds: ["fii", "adfw", "adfw-2026"],
    },
    V1,
  ),
  node(
    {
      id: "org:hub71",
      kind: "org",
      label: "Hub71",
      role: "Programme partner",
      summary: "Growth Stage with Hub71 at ADFW 2026, Dec 8.",
      eventIds: ["adfw-2026"],
    },
    V1,
  ),
  node(
    {
      id: "org:waldorf-bh",
      kind: "org",
      label: "Waldorf Astoria Beverly Hills",
      role: "Hotel",
      summary: "Milken host-hotel option. Budget uses five nights, May 1–6, 2027. Room not booked.",
      eventIds: ["milken"],
    },
    V1,
  ),
  node(
    {
      id: "org:air-canada",
      kind: "org",
      label: "Air Canada",
      role: "Airline",
      summary: "Davos outbound AC 880 is booked. Other 2027 flights remain estimates.",
      eventIds: ["davos", "milken", "liquidity", "superreturn", "sunvalley", "allin", "fii"],
    },
    V1,
  ),
  ...BASELINE_EVENTS.map((event) =>
    node(
      {
        id: `event:${event.id}`,
        kind: "event",
        label: event.name,
        role: event.speaking.likelihood === "Easy" ? "Easy speaking target" : "2027 event",
        summary: `${event.dateLabel}. ${event.city}. ${event.speaking.pitchAngle}`,
        eventIds: [event.id],
      },
      V1,
    ),
  ),
  node(
    {
      id: "event:adfw-2026",
      kind: "event",
      label: ADFW_2026.name,
      role: "Reference",
      summary: `${ADFW_2026.dateLabel}. ${ADFW_2026.notes}`,
      eventIds: ["adfw-2026"],
    },
    V1,
  ),
  node(
    {
      id: "person:aaron-taylor",
      kind: "person",
      label: "Aaron Taylor",
      role: "ADFW video",
      summary: "ADFW video is pending receipt. No video file from Aaron was found as of December 20, 2026.",
      eventIds: ["adfw", "adfw-2026"],
    },
    V2,
  ),
  node(
    {
      id: "person:renee",
      kind: "person",
      label: "Renee Wang",
      role: "Waldorf Astoria New York",
      summary: "Front Office Manager, Waldorf Astoria New York. Hospitality contact for the Milken room request.",
      eventIds: ["milken"],
    },
    V2,
  ),
  node(
    {
      id: "person:luigi",
      kind: "person",
      label: "Luigi Romaniello",
      role: "Waldorf Astoria New York",
      summary: "Copied on Brant's Dec 20, 2026 Milken-room email to Renee Wang.",
      eventIds: ["milken"],
    },
    V2,
  ),
  node(
    {
      id: "org:waldorf-ny",
      kind: "org",
      label: "Waldorf Astoria New York",
      role: "Hotel",
      summary: "Waldorf Astoria New York. Renee Wang, Luigi Romaniello, and later Alex Azcona are the hospitality contacts on the Dec 20 thread.",
      eventIds: ["milken"],
    },
    V2,
  ),
  node(
    {
      id: "person:chamath",
      kind: "person",
      label: "Chamath Palihapitiya",
      role: "Warm intro",
      summary: "Named All-In / Liquidity contact. Corresponded Mar–Apr 2026 on Liquidity 2026.",
      eventIds: ["liquidity", "allin"],
    },
    V2,
  ),
  node(
    {
      id: "person:jason",
      kind: "person",
      label: "Jason Calacanis",
      role: "All-In host",
      summary: "All-In host. Included with the All-In Summit and Liquidity Summit graph.",
      eventIds: ["liquidity", "allin"],
    },
    V2,
  ),
  node(
    {
      id: "person:sacks",
      kind: "person",
      label: "David Sacks",
      role: "All-In host",
      summary: "All-In host. Included with the All-In Summit and Liquidity Summit graph.",
      eventIds: ["liquidity", "allin"],
    },
    V2,
  ),
  node(
    {
      id: "person:friedberg",
      kind: "person",
      label: "David Friedberg",
      role: "All-In host",
      summary: "All-In host. Included with the All-In Summit and Liquidity Summit graph.",
      eventIds: ["liquidity", "allin"],
    },
    V2,
  ),
  node(
    {
      id: "person:michaela",
      kind: "person",
      label: "Michaela Virtue",
      role: "Speaker enquiries",
      summary: "Informa Connect speaker enquiries for SuperReturn.",
      eventIds: ["superreturn"],
    },
    V2,
  ),
  ...GRAPH_V2_CONTACTS.map((contact) =>
    node(
      {
        id: `person:${contact.id}`,
        kind: contact.name.includes("Team") || contact.name.includes("Desk") || contact.name.includes("Form") || contact.name.includes("Contact") || contact.name.includes("Support") || contact.name.includes("Committee") || contact.name.includes("Board") || contact.name.includes("Summit") || contact.name.includes("Membership") || contact.name.includes("Partnerships") || contact.name.includes("Media") || contact.name.includes("Programme")
          ? "org"
          : "person",
        label: contact.name,
        role: contact.orgRole,
        summary: `${contact.history}. ${contact.notes}`,
        eventIds: [contact.eventId],
      },
      V2,
    ),
  ),
  node(
    {
      id: "person:farid",
      kind: "person",
      label: "Farid Khreino",
      role: "Moderator",
      summary: "Hub71 moderator, Growth Stage panel, Dec 8, 2026.",
      eventIds: ["adfw-2026"],
    },
    V2,
  ),
  node(
    {
      id: "person:andrea",
      kind: "person",
      label: "Andrea Mollica",
      role: "Co-panelist",
      summary: "TAU Capital. Growth Stage panel, Dec 8, 2026.",
      eventIds: ["adfw-2026"],
    },
    V2,
  ),
  node(
    {
      id: "person:richard",
      kind: "person",
      label: "Richard Chenel",
      role: "Co-panelist",
      summary: "Chenel Capital Partners. Growth Stage panel, Dec 8, 2026.",
      eventIds: ["adfw-2026"],
    },
    V2,
  ),
  node(
    {
      id: "person:eric",
      kind: "person",
      label: "Eric Arnould",
      role: "Co-panelist",
      summary: "Jolt Capital. Growth Stage panel, Dec 8, 2026.",
      eventIds: ["adfw-2026"],
    },
    V2,
  ),
  node(
    {
      id: "person:ellecia",
      kind: "person",
      label: "Ellecia Saffron",
      role: "Moderator",
      summary: "Maysaffron. Sustainable View from Space, Dec 10, 2026.",
      eventIds: ["adfw-2026"],
    },
    V2,
  ),
  node(
    {
      id: "person:salem",
      kind: "person",
      label: "H.E. Salem Al Qubaisi",
      role: "Co-panelist",
      summary: "UAE Space Agency. Sustainable View from Space, Dec 10, 2026.",
      eventIds: ["adfw-2026"],
    },
    V2,
  ),
  node(
    {
      id: "person:hasan",
      kind: "person",
      label: "Hasan Al Hosani",
      role: "Co-panelist",
      summary: "Space42. Sustainable View from Space, Dec 10, 2026.",
      eventIds: ["adfw-2026"],
    },
    V2,
  ),
  node(
    {
      id: "person:hamdullah",
      kind: "person",
      label: "Dr Hamdullah Mohib",
      role: "Co-panelist",
      summary: "Marlan Space and Orbitworks. Sustainable View from Space, Dec 10, 2026.",
      eventIds: ["adfw-2026"],
    },
    V2,
  ),
  node(
    {
      id: "person:alex",
      kind: "person",
      label: "Alex Azcona",
      role: "Executive Office Manager",
      summary: "Waldorf Astoria New York Executive Office Manager. Copied by Renee Wang on Dec 20, 2026.",
      eventIds: ["milken"],
    },
    V3,
  ),
  node(
    {
      id: "org:cameo-bh",
      kind: "org",
      label: "Cameo Beverly Hills, LXR Hotels & Resorts",
      role: "Hotel",
      summary:
        "Booked / Actual. Deluxe 1 King Bed Room (Honors Discount), May 1–6, 2027 (5 nights). US$4,651.10 total. 1224 Beverwil Dr, Los Angeles, CA. Free cancellation until Apr 30, 2027 at 11:59 PM.",
      eventIds: ["milken"],
    },
    V4,
  ),
  node(
    {
      id: "opp:davos",
      kind: "opportunity",
      label: "WEF Davos 2027 Speaking & Side Events",
      role: "Not started",
      summary:
        "Official programme is invitation-only. Realistic route is a Davos side event such as unDavos or Davos Access. Outreach not started.",
      eventIds: ["davos"],
    },
    V1,
  ),
  node(
    {
      id: "opp:milken",
      kind: "opportunity",
      label: "Milken 2027 Speaking & Room (Waldorf Beverly Hills)",
      role: "Not started",
      summary:
        "Milken speaking route is not started. Waldorf Astoria Beverly Hills is the budget host hotel and is not booked.",
      eventIds: ["milken"],
    },
    V1,
  ),
  node(
    {
      id: "opp:liquidity",
      kind: "opportunity",
      label: "Liquidity Summit 2027 Speaking Slot",
      role: "Easy · Not started",
      summary:
        "Rated Easy. Application deposit paid Jun 3, 2026. Acceptance still pending. Speaking outreach not started.",
      eventIds: ["liquidity"],
    },
    V1,
  ),
  node(
    {
      id: "opp:superreturn",
      kind: "opportunity",
      label: "SuperReturn International 2027 Speaking Slot",
      role: "Not started",
      summary:
        "Speaker enquiry to Michaela Virtue is drafted in the notes and not sent. Outreach not started.",
      eventIds: ["superreturn"],
    },
    V1,
  ),
  node(
    {
      id: "opp:allin",
      kind: "opportunity",
      label: "All-In Summit 2027 Speaking Slot",
      role: "Easy · Not started",
      summary: "Rated Easy. Combine with Liquidity outreach after Liquidity acceptance. Outreach not started.",
      eventIds: ["allin"],
    },
    V1,
  ),
  node(
    {
      id: "opp:fii",
      kind: "opportunity",
      label: "FII10 Riyadh 2027 Speaking Slot",
      role: "Not started",
      summary: "Invitation or membership route. No FII correspondence found. Outreach not started.",
      eventIds: ["fii"],
    },
    V1,
  ),
  node(
    {
      id: "opp:adfw",
      kind: "opportunity",
      label: "ADFW 2027 Speaking Slot",
      role: "Easy · Not started",
      summary:
        "Rated Easy on the returning-speaker route from the two ADFW 2026 panels. Thank-you and 2027 enquiry wait on the ADFW video.",
      eventIds: ["adfw", "adfw-2026"],
    },
    V1,
  ),
  node(
    {
      id: "event:miami",
      kind: "event",
      label: "FII PRIORITY Miami 2027",
      role: "2027 event",
      summary:
        "Mar 31 – Apr 2, 2027. Miami Beach. Faena Hotel & Forum. Theme: The New Era: Power Shift. FII Institute, 5th edition.",
      eventIds: ["miami"],
    },
    V5,
  ),
  node(
    {
      id: "place:miami-beach",
      kind: "place",
      label: "Miami Beach",
      role: "City",
      summary: "Faena Hotel & Forum, Miami Beach, FL. Host city for FII PRIORITY Miami 2027.",
      eventIds: ["miami"],
    },
    V5,
  ),
  node(
    {
      id: "person:peter-diamandis",
      kind: "person",
      label: "Peter Diamandis",
      role: "FII Institute Board of Trustees",
      summary:
        "Peter Diamandis sits on the FII Institute Board of Trustees. No Abundance360 node is currently on this graph; the public tie recorded here is the FII Institute board role.",
      eventIds: ["miami", "fii"],
    },
    V5,
  ),
  node(
    {
      id: "org:mubadala",
      kind: "org",
      label: "Mubadala",
      role: "Gulf network",
      summary:
        "Abu Dhabi sovereign investor. Named here as a Gulf capital bridge alongside Hub71 for FII Institute events, including FII PRIORITY Miami and FII10 Riyadh.",
      eventIds: ["miami", "fii", "adfw", "adfw-2026"],
    },
    V5,
  ),
  node(
    {
      id: "org:loews-miami",
      kind: "org",
      label: "Loews Miami Beach Hotel",
      role: "Hotel",
      summary:
        "South Beach placeholder for the Miami stay. 3 nights Mar 30 – Apr 2, 2027. US$1,877.58 estimate. Not booked.",
      eventIds: ["miami"],
    },
    V5,
  ),
  node(
    {
      id: "person:c-fii-miami-mem",
      kind: "org",
      label: "FII Institute Membership",
      role: "FII Institute — Membership Community",
      summary:
        "Membership and session enquiry sent Dec 24, 2026 covering Miami and Riyadh. Official registration is via FII Institute annual membership.",
      eventIds: ["miami"],
    },
    V5,
  ),
  node(
    {
      id: "opp:miami",
      kind: "opportunity",
      label: "FII PRIORITY Miami 2027 Speaking Slot",
      role: "Outreach sent",
      summary:
        "Membership and session enquiry sent Dec 24, 2026 to FII Institute covering both Miami and Riyadh; awaiting reply. No public speaker application.",
      eventIds: ["miami"],
    },
    V5,
  ),
];

const HOST_EDGES: OppEdge[] = [
  edge({ id: "e-wef-davos", type: "event", from: "org:wef", to: "event:davos", label: "hosts", summary: "World Economic Forum hosts the Davos Annual Meeting." }, V1),
  edge({ id: "e-milken-event", type: "event", from: "org:milken", to: "event:milken", label: "hosts", summary: "Milken Institute hosts the Global Conference." }, V1),
  edge({ id: "e-liq-event", type: "event", from: "org:liquidity", to: "event:liquidity", label: "is the summit for", summary: "Liquidity Summit is the May 2027 Yountville event." }, V1),
  edge({ id: "e-allin-liq", type: "event", from: "org:allin", to: "event:liquidity", label: "presents", summary: "Liquidity Summit is presented by All-In." }, V1),
  edge({ id: "e-allin-event", type: "event", from: "org:allin", to: "event:allin", label: "hosts", summary: "All-In hosts the All-In Summit in Los Angeles." }, V1),
  edge({ id: "e-informa-sr", type: "event", from: "org:informa", to: "event:superreturn", label: "hosts", summary: "Informa Connect curates SuperReturn International." }, V1),
  edge({ id: "e-allen-sv", type: "event", from: "org:allen", to: "event:sunvalley", label: "hosts", summary: "Allen & Company hosts the Sun Valley Conference." }, V1),
  edge({ id: "e-fii-event", type: "event", from: "org:fii", to: "event:fii", label: "hosts", summary: "FII Institute hosts FII10 in Riyadh." }, V1),
  edge({ id: "e-adfw-2027", type: "event", from: "org:adfw", to: "event:adfw", label: "hosts", summary: "ADFW hosts Abu Dhabi Finance Week 2027, dates unconfirmed." }, V1),
  edge({ id: "e-adfw-2026", type: "event", from: "org:adfw", to: "event:adfw-2026", label: "hosted", summary: "ADFW hosted Abu Dhabi Finance Week 2026." }, V1),
  edge({ id: "e-hub71-2026", type: "event", from: "org:hub71", to: "event:adfw-2026", label: "partnered on Growth Stage", summary: "Growth Stage with Hub71, Dec 8, 2026." }, V1),
];

const ATTEND_EDGES: OppEdge[] = BASELINE_EVENTS.map((event) =>
  edge(
    {
      id: `e-brant-${event.id}`,
      type: "event",
      from: "person:brant",
      to: `event:${event.id}`,
      label: event.confirmedBooking ? "has a confirmed booking for" : "is tracking",
      summary: `${event.dateLabel}. Role at the event: ${event.speaking.selection}`,
      date: event.dateLabel,
    },
    V1,
  ),
);

export const OPP_EDGES: OppEdge[] = [
  edge(
    {
      id: "e-brant-mach33",
      type: "relationship",
      from: "person:brant",
      to: "org:mach33",
      label: "Co-founder, Chairman and CIO of",
      summary: "Brant is Co-founder, Chairman and Chief Investment Officer of Mach33 Financial Group.",
    },
    V1,
  ),
  edge(
    {
      id: "e-brant-book",
      type: "relationship",
      from: "person:brant",
      to: "org:principles",
      label: "author of",
      summary: "Author of The Principles of Expansion, to be published by the 2027 events.",
    },
    V1,
  ),
  edge(
    {
      id: "e-burnett-book",
      type: "relationship",
      from: "person:aaron-burnett",
      to: "org:principles",
      label: "co-author of",
      summary: "Named with Brant on The Principles of Expansion.",
    },
    V1,
  ),
  edge(
    {
      id: "e-mach33-spacex",
      type: "investment",
      from: "org:mach33",
      to: "org:spacex",
      label: "deep-tech investment in",
      summary: "Mach33 Financial Group deep-tech investment in SpaceX.",
    },
    V1,
  ),
  edge(
    {
      id: "e-mach33-neuralink",
      type: "investment",
      from: "org:mach33",
      to: "org:neuralink",
      label: "deep-tech investment in",
      summary: "Mach33 Financial Group deep-tech investment in Neuralink.",
    },
    V1,
  ),
  edge(
    {
      id: "e-mach33-apptronik",
      type: "investment",
      from: "org:mach33",
      to: "org:apptronik",
      label: "deep-tech investment in",
      summary: "Mach33 Financial Group deep-tech investment in Apptronik.",
    },
    V1,
  ),
  edge(
    {
      id: "e-mach33-sanctuary",
      type: "investment",
      from: "org:mach33",
      to: "org:sanctuary",
      label: "deep-tech investment in",
      summary: "Mach33 Financial Group deep-tech investment in Sanctuary AI.",
    },
    V1,
  ),
  edge(
    {
      id: "e-mach33-anthropic",
      type: "investment",
      from: "org:mach33",
      to: "org:anthropic",
      label: "deep-tech investment in",
      summary: "Mach33 Financial Group deep-tech investment in Anthropic.",
    },
    V1,
  ),
  edge(
    {
      id: "e-spacex-space-theme",
      type: "interest",
      from: "org:spacex",
      to: "event:adfw",
      label: "aligns with space theme of",
      summary: "Space and frontier-energy themes connect the SpaceX investment to the ADFW speaking route.",
    },
    V1,
  ),
  edge(
    {
      id: "e-apptronik-robotics",
      type: "interest",
      from: "org:apptronik",
      to: "event:superreturn",
      label: "aligns with deep-tech theme of",
      summary: "Physical AI and robotics theme aligns with SuperReturn's AI and Technology Innovation summit.",
    },
    V1,
  ),
  edge(
    {
      id: "e-milken-waldorf-bh",
      type: "event",
      from: "event:milken",
      to: "org:waldorf-bh",
      label: "uses host hotel",
      summary: "Milken sessions are walkable from Waldorf Astoria Beverly Hills. Room not booked.",
    },
    V1,
  ),
  edge(
    {
      id: "e-brant-ac",
      type: "event",
      from: "person:brant",
      to: "org:air-canada",
      label: "booked outbound travel on",
      summary: "Davos outbound AC 880 is booked. Return not booked.",
      date: "Jan 16, 2027",
    },
    V1,
  ),
  edge(
    {
      id: "e-ac-davos",
      type: "event",
      from: "org:air-canada",
      to: "event:davos",
      label: "operates outbound flight for",
      summary: "AC 880 Toronto to Zurich, Sat Jan 16, 2027.",
      date: "Jan 16, 2027",
    },
    V1,
  ),
  edge(
    {
      id: "e-brant-adfw-2026",
      type: "event",
      from: "person:brant",
      to: "event:adfw-2026",
      label: "spoke at",
      summary: "Spoke on two panels: Financing Deep Tech, and Sustainable View from Space.",
      date: "Dec 8–10, 2026",
    },
    V1,
  ),
  edge(
    {
      id: "e-brant-adfw-alumni",
      type: "relationship",
      from: "person:brant",
      to: "org:adfw",
      label: "2026 speaker alumnus of",
      summary: "Returning-speaker route for ADFW 2027 is based on the two 2026 panels.",
    },
    V1,
  ),
  edge(
    {
      id: "e-brant-hub71",
      type: "relationship",
      from: "person:brant",
      to: "org:hub71",
      label: "2026 Growth Stage speaker with",
      summary: "Spoke on Beyond the Prototype: Financing Deep Tech, Growth Stage with Hub71.",
      date: "Dec 8, 2026",
    },
    V1,
  ),
  ...HOST_EDGES,
  ...ATTEND_EDGES,
  edge(
    {
      id: "e-brant-aaron-taylor",
      type: "relationship",
      from: "person:brant",
      to: "person:aaron-taylor",
      label: "awaiting ADFW video from",
      summary: "Aaron's ADFW video is pending receipt as of December 20, 2026.",
    },
    V2,
  ),
  edge(
    {
      id: "e-aaron-taylor-video",
      type: "communication",
      from: "person:aaron-taylor",
      to: "person:brant",
      label: "ADFW video still pending",
      summary: "No video file or attachment from Aaron was found as of December 20, 2026.",
      date: "Dec 20, 2026",
    },
    V2,
  ),
  edge(
    {
      id: "e-brant-renee",
      type: "relationship",
      from: "person:brant",
      to: "person:renee",
      label: "Waldorf Astoria NY hospitality contact",
      summary: "Brant wrote to Renee Wang at Waldorf Astoria New York about a Milken-week room.",
    },
    V2,
  ),
  edge(
    {
      id: "e-brant-luigi",
      type: "relationship",
      from: "person:brant",
      to: "person:luigi",
      label: "Waldorf Astoria NY hospitality contact",
      summary: "Luigi Romaniello was copied on the Dec 20 Milken-room email.",
    },
    V2,
  ),
  edge(
    {
      id: "e-renee-waldorf-ny",
      type: "relationship",
      from: "person:renee",
      to: "org:waldorf-ny",
      label: "Front Office Manager at",
      summary: "Renee Wang is Front Office Manager at Waldorf Astoria New York.",
    },
    V2,
  ),
  edge(
    {
      id: "e-luigi-waldorf-ny",
      type: "relationship",
      from: "person:luigi",
      to: "org:waldorf-ny",
      label: "Waldorf Astoria New York contact",
      summary: "Luigi Romaniello is a Waldorf Astoria New York contact on the Dec 20 thread.",
    },
    V2,
  ),
  edge(
    {
      id: "e-brant-email-renee",
      type: "communication",
      from: "person:brant",
      to: "person:renee",
      label: "emailed re: Milken room",
      summary: "Dec 20, 2026 email asking for help with a Waldorf Astoria Beverly Hills room for Milken. Luigi Romaniello was copied.",
      date: "Dec 20, 2026",
    },
    V2,
  ),
  edge(
    {
      id: "e-brant-email-luigi",
      type: "communication",
      from: "person:brant",
      to: "person:luigi",
      label: "copied on Milken room email",
      summary: "Luigi Romaniello was copied on Brant's Dec 20, 2026 email to Renee Wang.",
      date: "Dec 20, 2026",
    },
    V2,
  ),
  edge(
    {
      id: "e-waldorf-milken",
      type: "event",
      from: "org:waldorf-ny",
      to: "org:waldorf-bh",
      label: "asked to help with room at",
      summary: "The Dec 20 request asked Waldorf Astoria New York to help with Waldorf Astoria Beverly Hills for Milken.",
      date: "Dec 20, 2026",
    },
    V2,
  ),
  ...(["chamath", "jason", "sacks", "friedberg"] as const).flatMap((id) => [
    edge(
      {
        id: `e-${id}-allin`,
        type: "relationship",
        from: `person:${id}`,
        to: "org:allin",
        label: "All-In host",
        summary: "Named with the All-In Summit graph.",
      },
      V2,
    ),
    edge(
      {
        id: `e-${id}-liq`,
        type: "event",
        from: `person:${id}`,
        to: "event:liquidity",
        label: "associated with",
        summary: "All-In presents Liquidity Summit.",
      },
      V2,
    ),
  ]),
  edge(
    {
      id: "e-chamath-brant",
      type: "communication",
      from: "person:chamath",
      to: "person:brant",
      label: "corresponded on Liquidity 2026",
      summary: "Corresponded Mar–Apr 2026 on Liquidity 2026 and referred Liquidity operations to Kimber.",
      date: "Mar–Apr 2026",
    },
    V2,
  ),
  edge(
    {
      id: "e-michaela-informa",
      type: "relationship",
      from: "person:michaela",
      to: "org:informa",
      label: "speaker enquiries for",
      summary: "Michaela Virtue is the Informa Connect speaker-enquiry contact.",
    },
    V2,
  ),
  edge(
    {
      id: "e-michaela-sr",
      type: "event",
      from: "person:michaela",
      to: "event:superreturn",
      label: "speaker contact for",
      summary: "Primary SuperReturn speaker contact. Draft enquiry not sent.",
    },
    V2,
  ),
  ...GRAPH_V2_CONTACTS.map((contact) =>
    edge(
      {
        id: `e-contact-${contact.id}`,
        type: "relationship",
        from: `person:${contact.id}`,
        to: `event:${contact.eventId}`,
        label: contact.type,
        summary: `${contact.orgRole}. ${contact.notes}`,
      },
      V2,
    ),
  ),
  ...GRAPH_V2_LEDGER.map((entry) =>
    edge(
      {
        id: `e-ledger-${entry.id}`,
        type: entry.direction === "Event Appearance" ? "event" : "communication",
        from: "person:brant",
        to: `event:${entry.eventId}`,
        label: entry.summary,
        summary: `${entry.party}. ${entry.outcome} Follow-up: ${entry.followUp}`,
        date: entry.date,
      },
      V2,
    ),
  ),
  edge(
    {
      id: "e-interest-liq",
      type: "interest",
      from: "person:brant",
      to: "event:liquidity",
      label: "speaking target (Easy)",
      summary: EVENTS.find((event) => event.id === "liquidity")?.speaking.pitchAngle ?? "",
    },
    V2,
  ),
  edge(
    {
      id: "e-interest-allin",
      type: "interest",
      from: "person:brant",
      to: "event:allin",
      label: "speaking target (Easy)",
      summary: EVENTS.find((event) => event.id === "allin")?.speaking.pitchAngle ?? "",
    },
    V2,
  ),
  edge(
    {
      id: "e-interest-adfw",
      type: "interest",
      from: "person:brant",
      to: "event:adfw",
      label: "speaking target (Easy)",
      summary: EVENTS.find((event) => event.id === "adfw")?.speaking.pitchAngle ?? "",
    },
    V2,
  ),
  edge(
    {
      id: "e-interest-book-davos",
      type: "interest",
      from: "org:principles",
      to: "event:davos",
      label: "topic alignment",
      summary: "Davos pitch angle: AI and humanity, matching The Principles of Expansion.",
    },
    V2,
  ),
  edge(
    {
      id: "e-interest-book-milken",
      type: "interest",
      from: "org:principles",
      to: "event:milken",
      label: "topic alignment",
      summary: "Milken pitch angle uses The Principles of Expansion for investors and policy leaders.",
    },
    V2,
  ),
  edge(
    {
      id: "e-interest-physical-ai",
      type: "interest",
      from: "person:brant",
      to: "org:apptronik",
      label: "Physical AI and robotics interest",
      summary: "Core research interest in Physical AI and robotics, linked to the Apptronik investment node.",
    },
    V2,
  ),
  edge(
    {
      id: "e-interest-space",
      type: "interest",
      from: "person:brant",
      to: "org:spacex",
      label: "Space and frontier energy interest",
      summary: "Core research interest in space and frontier energy, linked to the SpaceX investment node.",
    },
    V2,
  ),
  edge(
    {
      id: "e-interest-epistemic",
      type: "interest",
      from: "person:brant",
      to: "org:principles",
      label: "epistemic / autogenic architecture interest",
      summary: "The book asks when growth takes the form of expansion rather than collapse, and argues understanding must grow with capability.",
    },
    V2,
  ),
  edge(
    {
      id: "e-adgm-fii",
      type: "relationship",
      from: "org:adgm",
      to: "event:fii",
      label: "possible Gulf intro route for",
      summary: "FII10 notes name ADFW, Hub71, and ADGM as possible Gulf intro routes.",
    },
    V2,
  ),
  ...(["farid", "andrea", "richard", "eric", "ellecia", "salem", "hasan", "hamdullah"] as const).map((id) =>
    edge(
      {
        id: `e-panel-${id}`,
        type: "event",
        from: `person:${id}`,
        to: "event:adfw-2026",
        label: "spoke with Brant at",
        summary: "ADFW 2026 panel participant.",
        date: "Dec 2026",
      },
      V2,
    ),
  ),
  edge(
    {
      id: "e-renee-reply",
      type: "communication",
      from: "person:renee",
      to: "person:brant",
      label: "replied; checking Waldorf Beverly Hills",
      summary: "Dec 20, 2026, 10:52 PM ET: Renee replied that they would check Waldorf Astoria Beverly Hills for those dates.",
      date: "Dec 20, 2026, 10:52 PM ET",
    },
    V3,
  ),
  edge(
    {
      id: "e-renee-alex",
      type: "communication",
      from: "person:renee",
      to: "person:alex",
      label: "copied on reply",
      summary: "Renee copied Alex Azcona, Executive Office Manager, on the Dec 20 reply.",
      date: "Dec 20, 2026, 10:52 PM ET",
    },
    V3,
  ),
  edge(
    {
      id: "e-alex-waldorf",
      type: "relationship",
      from: "person:alex",
      to: "org:waldorf-ny",
      label: "Executive Office Manager at",
      summary: "Alex Azcona is Executive Office Manager at Waldorf Astoria New York.",
    },
    V3,
  ),
  edge(
    {
      id: "e-brant-alex",
      type: "relationship",
      from: "person:brant",
      to: "person:alex",
      label: "Waldorf Astoria NY hospitality contact",
      summary: "Alex Azcona was added to the Milken-room thread on Dec 20, 2026.",
    },
    V3,
  ),
  edge(
    {
      id: "e-renee-bh",
      type: "event",
      from: "person:renee",
      to: "org:waldorf-bh",
      label: "checking room availability at",
      summary: "Renee said she would ask around at Waldorf Astoria Beverly Hills for the Milken dates.",
      date: "Dec 20, 2026",
    },
    V3,
  ),
  edge({ id: "e-brant-opp-davos", type: "interest", from: "person:brant", to: "opp:davos", label: "pursues", summary: "Davos speaking and side-event route. Outreach not started." }, V1),
  edge({ id: "e-brant-opp-milken", type: "interest", from: "person:brant", to: "opp:milken", label: "pursues", summary: "Milken speaking and Waldorf Beverly Hills room. Outreach not started at baseline." }, V1),
  edge({ id: "e-brant-opp-liq", type: "interest", from: "person:brant", to: "opp:liquidity", label: "pursues", summary: "Liquidity Summit speaking slot, rated Easy. Outreach not started." }, V1),
  edge({ id: "e-brant-opp-sr", type: "interest", from: "person:brant", to: "opp:superreturn", label: "pursues", summary: "SuperReturn speaking slot. Outreach not started." }, V1),
  edge({ id: "e-brant-opp-allin", type: "interest", from: "person:brant", to: "opp:allin", label: "pursues", summary: "All-In Summit speaking slot, rated Easy. Outreach not started." }, V1),
  edge({ id: "e-brant-opp-fii", type: "interest", from: "person:brant", to: "opp:fii", label: "pursues", summary: "FII10 speaking slot. Outreach not started." }, V1),
  edge({ id: "e-brant-opp-adfw", type: "interest", from: "person:brant", to: "opp:adfw", label: "pursues", summary: "ADFW 2027 speaking slot, rated Easy. Outreach not started." }, V1),
  edge({ id: "e-opp-davos-event", type: "event", from: "opp:davos", to: "event:davos", label: "hosted at", summary: "WEF Annual Meeting, Davos, Jan 18–22, 2027." }, V1),
  edge({ id: "e-opp-milken-event", type: "event", from: "opp:milken", to: "event:milken", label: "hosted at", summary: "Milken Institute Global Conference, May 2–5, 2027." }, V1),
  edge({ id: "e-opp-liq-event", type: "event", from: "opp:liquidity", to: "event:liquidity", label: "hosted at", summary: "Liquidity Summit, May 23–26, 2027." }, V1),
  edge({ id: "e-opp-sr-event", type: "event", from: "opp:superreturn", to: "event:superreturn", label: "hosted at", summary: "SuperReturn International, Jun 7–11, 2027." }, V1),
  edge({ id: "e-opp-allin-event", type: "event", from: "opp:allin", to: "event:allin", label: "hosted at", summary: "All-In Summit, Sep 12–14, 2027." }, V1),
  edge({ id: "e-opp-fii-event", type: "event", from: "opp:fii", to: "event:fii", label: "hosted at", summary: "FII10, Oct 25–28, 2027." }, V1),
  edge({ id: "e-opp-adfw-event", type: "event", from: "opp:adfw", to: "event:adfw", label: "hosted at", summary: "Abu Dhabi Finance Week 2027, dates unconfirmed." }, V1),
  edge({ id: "e-opp-milken-waldorf", type: "event", from: "opp:milken", to: "org:waldorf-bh", label: "needs a room at", summary: "Budget stay is Waldorf Astoria Beverly Hills. Room not booked." }, V1),
  edge({ id: "e-spacex-opp-adfw", type: "investment", from: "org:spacex", to: "opp:adfw", label: "supports thesis / proof point", summary: "Mach33 SpaceX investment supports the space and deep-tech speaking thesis for ADFW 2027." }, V1),
  edge({ id: "e-apptronik-opp-sr", type: "investment", from: "org:apptronik", to: "opp:superreturn", label: "supports thesis / proof point", summary: "Mach33 Apptronik investment supports the Physical AI and robotics thesis for SuperReturn." }, V1),
  edge({ id: "e-neuralink-opp-davos", type: "investment", from: "org:neuralink", to: "opp:davos", label: "supports thesis / proof point", summary: "Mach33 Neuralink investment supports the AI and humanity thesis for Davos side events." }, V1),
  edge({ id: "e-sanctuary-opp-sr", type: "investment", from: "org:sanctuary", to: "opp:superreturn", label: "supports thesis / proof point", summary: "Mach33 Sanctuary AI investment supports the Physical AI thesis for SuperReturn." }, V1),
  edge({ id: "e-anthropic-opp-allin", type: "investment", from: "org:anthropic", to: "opp:allin", label: "supports thesis / proof point", summary: "Mach33 Anthropic investment supports the AI thesis for All-In Summit." }, V1),
  edge({ id: "e-mach33-opp-adfw", type: "relationship", from: "org:mach33", to: "opp:adfw", label: "backs speaking proof point", summary: "ADFW 2026 panels are the returning-speaker proof point for the 2027 slot." }, V1),
  edge(
    {
      id: "e-brant-opp-milken-email",
      type: "communication",
      from: "person:brant",
      to: "opp:milken",
      label: "emailed re: Milken room",
      summary: "Dec 20, 2026 email to Renee Wang, copying Luigi Romaniello, asking for Waldorf Astoria Beverly Hills help.",
      date: "Dec 20, 2026",
    },
    V2,
  ),
  edge(
    {
      id: "e-renee-opp-milken",
      type: "communication",
      from: "person:renee",
      to: "opp:milken",
      label: "checking Waldorf Beverly Hills availability",
      summary: "Dec 20, 2026, 10:52 PM ET: Renee said she would check Waldorf Astoria Beverly Hills for the Milken dates.",
      date: "Dec 20, 2026, 10:52 PM ET",
    },
    V3,
  ),
  edge(
    {
      id: "e-alex-opp-milken",
      type: "communication",
      from: "person:alex",
      to: "opp:milken",
      label: "copied on Waldorf follow-up",
      summary: "Alex Azcona was copied on Renee Wang's Dec 20 reply about the Milken room request.",
      date: "Dec 20, 2026, 10:52 PM ET",
    },
    V3,
  ),
  edge(
    {
      id: "e-brant-cameo",
      type: "event",
      from: "person:brant",
      to: "org:cameo-bh",
      label: "booked stay at",
      summary:
        "Booked / Actual: Cameo Beverly Hills, LXR Hotels & Resorts, May 1–6, 2027 (5 nights). Deluxe 1 King Bed Room. US$4,651.10.",
      date: "May 1–6, 2027",
    },
    V4,
  ),
  edge(
    {
      id: "e-milken-cameo",
      type: "event",
      from: "event:milken",
      to: "org:cameo-bh",
      label: "uses booked hotel",
      summary: "Cameo Beverly Hills is the booked Milken base after Waldorf Astoria Beverly Hills was booked out by Milken Institute.",
    },
    V4,
  ),
  edge(
    {
      id: "e-opp-milken-cameo",
      type: "event",
      from: "opp:milken",
      to: "org:cameo-bh",
      label: "stays at",
      summary: "Milken stay is booked at Cameo Beverly Hills, May 1–6, 2027.",
    },
    V4,
  ),
  edge(
    {
      id: "e-fii-miami",
      type: "event",
      from: "org:fii",
      to: "event:miami",
      label: "hosts",
      summary: "FII Institute hosts FII PRIORITY Miami 2027, 5th edition, Mar 31 – Apr 2.",
    },
    V5,
  ),
  edge(
    {
      id: "e-miami-place",
      type: "event",
      from: "event:miami",
      to: "place:miami-beach",
      label: "located_at",
      summary: "FII PRIORITY Miami 2027 is located at Faena Hotel & Forum, Miami Beach.",
    },
    V5,
  ),
  edge(
    {
      id: "e-miami-fii-membership",
      type: "event",
      from: "event:miami",
      to: "event:fii",
      label: "shared_membership",
      summary:
        "FII Institute annual membership is shared with FII10 Riyadh and budgeted once on FII10 (US$17,250.00).",
    },
    V5,
  ),
  edge(
    {
      id: "e-fii-miami-membership",
      type: "event",
      from: "event:fii",
      to: "event:miami",
      label: "shared_membership",
      summary:
        "FII10 Riyadh shares the FII Institute annual membership with FII PRIORITY Miami 2027.",
    },
    V5,
  ),
  edge(
    {
      id: "e-miami-precursor-fii",
      type: "event",
      from: "event:miami",
      to: "event:fii",
      label: "precursor_to",
      summary: "FII PRIORITY Miami (Mar 31 – Apr 2, 2027) precedes FII10 Riyadh (Oct 25–28, 2027).",
    },
    V5,
  ),
  edge(
    {
      id: "e-brant-miami",
      type: "event",
      from: "person:brant",
      to: "event:miami",
      label: "is tracking",
      summary: "Mar 31 – Apr 2, 2027. Membership and session enquiry sent Dec 24, 2026; awaiting reply.",
      date: "Mar 31 – Apr 2, 2027",
    },
    V5,
  ),
  edge(
    {
      id: "e-diamandis-fii",
      type: "relationship",
      from: "person:peter-diamandis",
      to: "org:fii",
      label: "Board of Trustees",
      summary: "Peter Diamandis is on the FII Institute Board of Trustees.",
    },
    V5,
  ),
  edge(
    {
      id: "e-diamandis-miami",
      type: "event",
      from: "person:peter-diamandis",
      to: "event:miami",
      label: "FII Institute trustee for",
      summary: "Board of Trustees tie from FII Institute to FII PRIORITY Miami 2027.",
    },
    V5,
  ),
  edge(
    {
      id: "e-hub71-miami",
      type: "relationship",
      from: "org:hub71",
      to: "event:miami",
      label: "possible Gulf / deep-tech bridge for",
      summary:
        "Hub71 is already on the graph from the ADFW 2026 Growth Stage. Miami is the FII PRIORITY Americas summit on the same FII Institute membership path.",
    },
    V5,
  ),
  edge(
    {
      id: "e-mubadala-miami",
      type: "relationship",
      from: "org:mubadala",
      to: "event:miami",
      label: "possible Gulf capital bridge for",
      summary: "Mubadala is recorded as a Gulf sovereign-capital bridge for FII PRIORITY Miami 2027.",
    },
    V5,
  ),
  edge(
    {
      id: "e-mubadala-fii",
      type: "relationship",
      from: "org:mubadala",
      to: "event:fii",
      label: "possible Gulf capital bridge for",
      summary: "Mubadala is recorded as a Gulf sovereign-capital bridge for FII10 Riyadh.",
    },
    V5,
  ),
  edge(
    {
      id: "e-hub71-mubadala",
      type: "relationship",
      from: "org:hub71",
      to: "org:mubadala",
      label: "Abu Dhabi ecosystem neighbour of",
      summary: "Hub71 and Mubadala sit in the Abu Dhabi capital and startup network already used as a Gulf intro route.",
    },
    V5,
  ),
  edge(
    {
      id: "e-miami-loews",
      type: "event",
      from: "event:miami",
      to: "org:loews-miami",
      label: "uses budget hotel placeholder",
      summary: "Loews Miami Beach Hotel – South Beach, 3 nights Mar 30 – Apr 2, 2027. Estimate; unbooked.",
    },
    V5,
  ),
  edge(
    {
      id: "e-contact-c-fii-miami-mem",
      type: "relationship",
      from: "person:c-fii-miami-mem",
      to: "event:miami",
      label: "Sponsorship / Membership",
      summary: "FII Institute Membership Community. Enquiry sent Dec 24, 2026; awaiting reply.",
    },
    V5,
  ),
  edge(
    {
      id: "e-ledger-l-fii-outreach-miami",
      type: "communication",
      from: "person:brant",
      to: "event:miami",
      label: "Membership and session enquiry sent to FII Institute covering Miami and Riyadh",
      summary: "FII Institute. Awaiting reply. Follow-up: Wait for FII Institute's reply on membership and a possible session.",
      date: "Dec 24, 2026",
    },
    V5,
  ),
  edge(
    {
      id: "e-ledger-l-fii-outreach-fii",
      type: "communication",
      from: "person:brant",
      to: "event:fii",
      label: "Membership and session enquiry sent to FII Institute covering Miami and Riyadh",
      summary: "FII Institute. Awaiting reply. Follow-up: Wait for FII Institute's reply on membership and a possible session.",
      date: "Dec 24, 2026",
    },
    V5,
  ),
  edge(
    {
      id: "e-brant-opp-miami",
      type: "interest",
      from: "person:brant",
      to: "opp:miami",
      label: "pursues",
      summary: "FII PRIORITY Miami speaking slot. Outreach sent Dec 24, 2026; awaiting reply.",
    },
    V5,
  ),
  edge(
    {
      id: "e-opp-miami-event",
      type: "event",
      from: "opp:miami",
      to: "event:miami",
      label: "hosted at",
      summary: "FII PRIORITY Miami 2027, Mar 31 – Apr 2, 2027.",
    },
    V5,
  ),
  edge(
    {
      id: "e-interest-miami",
      type: "interest",
      from: "person:brant",
      to: "event:miami",
      label: "speaking target",
      summary: EVENTS.find((event) => event.id === "miami")?.speaking.pitchAngle ?? "",
    },
    V5,
  ),
  edge(
    {
      id: "e-ledger-l-fii-reply-miami",
      type: "communication",
      from: "org:fii",
      to: "event:miami",
      label: "Membership Team replied on calendar-year coverage and speaking",
      summary:
        "One calendar-year membership covers FII PRIORITY Miami, PRIORITY Europe, PRIORITY Asia, and FII10 Flagship. Speaking is separate from membership; speaker bio invited for the Program team.",
      date: "Dec 24, 2026",
    },
    V6,
  ),
  edge(
    {
      id: "e-ledger-l-fii-reply-fii",
      type: "communication",
      from: "org:fii",
      to: "event:fii",
      label: "Membership Team replied on calendar-year coverage and speaking",
      summary:
        "FII10 Flagship access is limited to Officials, active Members, Strategic Partners, and Speakers. First member US$15,000 (US$17,250 with 15% VAT). Payment after committee approval.",
      date: "Dec 24, 2026",
    },
    V6,
  ),
  edge(
    {
      id: "e-ledger-l-fii-bio-miami",
      type: "communication",
      from: "person:brant",
      to: "event:miami",
      label: "sent approved ADFW 2026 speaker bio and session themes",
      summary:
        "Book and Harvard deck links included. Suggested themes: sovereign/patient capital for deep tech, AI compute and energy/space infrastructure, and first-principles hard-tech risk.",
      date: "Dec 24, 2026",
    },
    V6,
  ),
  edge(
    {
      id: "e-ledger-l-fii-bio-fii",
      type: "communication",
      from: "person:brant",
      to: "event:fii",
      label: "sent approved ADFW 2026 speaker bio and session themes",
      summary:
        "Book and Harvard deck links included. Suggested themes: sovereign/patient capital for deep tech, AI compute and energy/space infrastructure, and first-principles hard-tech risk.",
      date: "Dec 24, 2026",
    },
    V6,
  ),
  edge(
    {
      id: "e-ac-milken",
      type: "event",
      from: "org:air-canada",
      to: "event:milken",
      label: "operates outbound flight for",
      summary: "AC 787 Toronto to Los Angeles, Sat May 1, 2027. Business Class Standard. Return not booked.",
      date: "May 1, 2027",
    },
    V7,
  ),
  edge(
    {
      id: "e-ledger-l-sr-enquiry",
      type: "communication",
      from: "person:brant",
      to: "event:superreturn",
      label: "speaker enquiry sent to Michaela Virtue",
      summary:
        "Pitched the AI & Tech Innovation in PE Summit, Sovereignty Summit, or SuperReturn Venture. Out of office until Tue Jan 5, 2027. Follow up in early January.",
      date: "Dec 24, 2026",
    },
    V8,
  ),
  edge(
    {
      id: "e-ledger-l-milken-enquiry",
      type: "communication",
      from: "person:brant",
      to: "event:milken",
      label: "speaker enquiry sent to the Programme Team",
      summary:
        "Three angles: The Principles of Expansion, Beyond the Prototype, and AI-First Economy infrastructure. Awaiting reply.",
      date: "Dec 24, 2026",
    },
    V8,
  ),
  edge(
    {
      id: "e-ledger-l-davos-out-24",
      type: "communication",
      from: "person:brant",
      to: "event:davos",
      label: "Davos side-event speaker enquiries sent",
      summary:
        "Davos Innovation Week, Davos Superintelligence Summit, Davos Space Day, Space Futures at House of Europe, and Swiss Space Ecosystem.",
      date: "Dec 24, 2026",
    },
    V8,
  ),
  edge(
    {
      id: "e-ledger-l-davos-out-25",
      type: "communication",
      from: "person:brant",
      to: "event:davos",
      label: "further Davos side-event speaker enquiries sent",
      summary: "Future Investments Circle, USA House, Alpine Tech Forum, Investor House, and Davos Lodge KAIROS 2027.",
      date: "Dec 25, 2026",
    },
    V8,
  ),
  edge(
    {
      id: "e-ledger-l-davos-replies-25",
      type: "communication",
      from: "event:davos",
      to: "person:brant",
      label: "Davos side-event replies received",
      summary:
        "Davos Innovation Week welcomed Brant as a panellist and is seeking a financial contribution. Alpine Tech Forum forwarded the pitch. Swiss Space Ecosystem and Space Futures sent auto-replies. Davos Lodge KAIROS 2027 offered a paid partnership panel; decision pending. KAIROS amounts are not in the budget.",
      date: "Dec 25, 2026",
    },
    V8,
  ),
  edge(
    {
      id: "e-ledger-l-fii-program-27-miami",
      type: "communication",
      from: "org:fii",
      to: "event:miami",
      label: "speaker bio shared with the Program team",
      summary: "Program team will be in touch if there is a suitable opportunity. Membership application still to be completed.",
      date: "Dec 27, 2026",
    },
    V8,
  ),
  edge(
    {
      id: "e-ledger-l-fii-program-27-fii",
      type: "communication",
      from: "org:fii",
      to: "event:fii",
      label: "speaker bio shared with the Program team",
      summary: "Program team will be in touch if there is a suitable opportunity. Membership application still to be completed.",
      date: "Dec 27, 2026",
    },
    V8,
  ),
  edge(
    {
      id: "e-ac-davos-return",
      type: "event",
      from: "org:air-canada",
      to: "event:davos",
      label: "operates return flight for",
      summary: "AC 881 Zurich to Toronto, Fri Jan 22, 2027. Nonstop, Boeing 787-9, Premium Economy Latitude.",
      date: "Jan 22, 2027",
    },
    V9,
  ),
];

export const NODE_KIND_LABEL: Record<OppNodeKind, string> = {
  person: "People",
  org: "Companies",
  event: "Events",
  place: "Places",
  opportunity: "Opportunities",
};

export const EDGE_TYPE_LABEL: Record<OppEdgeType, string> = {
  relationship: "Relationships",
  communication: "Communications",
  interest: "Interests",
  investment: "Investments",
  event: "Events",
};

export function versionRecord(version: number): GraphVersionRecord {
  return GRAPH_VERSIONS.find((item) => item.version === version) ?? GRAPH_VERSIONS[GRAPH_VERSIONS.length - 1];
}

const MILKEN_OPP_BY_VERSION: Record<
  number,
  { label?: string; role: string; summary: string; updatedInVersion: number; recordedAt: string }
> = {
  1: {
    role: "Not started",
    summary: "Milken speaking route is not started. Waldorf Astoria Beverly Hills is the budget host hotel and is not booked.",
    updatedInVersion: 1,
    recordedAt: "2026-12-14T09:00:00-05:00",
  },
  2: {
    role: "Waiting",
    summary:
      "Brant emailed Renee Wang on Dec 20, 2026, copying Luigi Romaniello, asking for help with a Waldorf Astoria Beverly Hills room for Milken.",
    updatedInVersion: 2,
    recordedAt: "2026-12-20T18:00:00-05:00",
  },
  3: {
    role: "Waiting on Renee Wang / Alex Azcona follow-up",
    summary:
      "Renee Wang replied at 10:52 PM ET on Dec 20, 2026, copied Alex Azcona, and said she would check Waldorf Astoria Beverly Hills.",
    updatedInVersion: 3,
    recordedAt: "2026-12-20T22:52:00-05:00",
  },
  4: {
    label: "Milken 2027 Speaking & Stay",
    role: "Hotel booked",
    summary:
      "Cameo Beverly Hills, LXR Hotels & Resorts is booked May 1–6, 2027 (5 nights), US$4,651.10. Speaking route is still not started. Waldorf Astoria Beverly Hills is booked out by Milken Institute.",
    updatedInVersion: 4,
    recordedAt: "2026-12-23T18:00:00-05:00",
  },
  7: {
    label: "Milken 2027 Speaking & Stay",
    role: "Hotel and outbound booked",
    summary:
      "Cameo Beverly Hills, LXR Hotels & Resorts is booked May 1–6, 2027 (5 nights), US$4,651.10. Outbound AC 787 is booked Sat May 1, 2027, Business Class Standard. Return not booked. Speaking route is still not started.",
    updatedInVersion: 7,
    recordedAt: "2026-12-24T18:00:00-05:00",
  },
  8: {
    label: "Milken 2027 Speaking & Stay",
    role: "Outreach sent",
    summary:
      "Speaker enquiry sent Dec 24, 2026. Cameo Beverly Hills is booked May 1–6. Outbound AC 787 is booked. Return planned for Thu May 6, 2027; not booked. Fee estimate US$35,000.",
    updatedInVersion: 8,
    recordedAt: "2026-12-27T15:00:00-05:00",
  },
};

const DAVOS_OPP_BY_VERSION: Record<number, { role: string; summary: string; updatedInVersion: number; recordedAt: string }> = {
  8: {
    role: "In discussion",
    summary:
      "Side-event speaker enquiries sent Dec 24–25, 2026. Davos Innovation Week welcomed Brant as a panellist. Davos Lodge KAIROS 2027 offered a paid partnership panel; decision pending. Return planned for Fri Jan 22, 2027; not booked.",
    updatedInVersion: 8,
    recordedAt: "2026-12-27T15:00:00-05:00",
  },
  9: {
    role: "In discussion",
    summary:
      "Side-event speaker enquiries sent Dec 24–25, 2026. Davos Innovation Week welcomed Brant as a panellist. Davos Lodge KAIROS 2027 offered a paid partnership panel; decision pending. Return AC 881 booked Fri Jan 22, 2027, Zurich to Toronto, Premium Economy Latitude.",
    updatedInVersion: 9,
    recordedAt: "2027-01-02T12:00:00-05:00",
  },
};

const SUPERRETURN_OPP_BY_VERSION: Record<
  number,
  { role: string; summary: string; updatedInVersion: number; recordedAt: string }
> = {
  8: {
    role: "Outreach sent",
    summary:
      "Speaker enquiry sent Dec 24, 2026 to Michaela Virtue. Out of office until Tue Jan 5, 2027. Follow up in early January.",
    updatedInVersion: 8,
    recordedAt: "2026-12-27T15:00:00-05:00",
  },
};

const AIR_CANADA_BY_VERSION: Record<number, { summary: string; updatedInVersion: number; recordedAt: string }> = {
  7: {
    summary: "Davos outbound AC 880 is booked. Milken outbound AC 787 is booked. Other 2027 flights remain estimates.",
    updatedInVersion: 7,
    recordedAt: "2026-12-24T18:00:00-05:00",
  },
  9: {
    summary:
      "Davos AC 880 outbound and AC 881 return are booked. Milken outbound AC 787 is booked. Other 2027 flights remain estimates.",
    updatedInVersion: 9,
    recordedAt: "2027-01-02T12:00:00-05:00",
  },
};

const WALDORF_BH_BY_VERSION: Record<number, { role: string; summary: string; updatedInVersion: number; recordedAt: string }> = {
  4: {
    role: "Conference campus hotel",
    summary:
      "Milken Institute booked out the entire Waldorf Astoria Beverly Hills as part of its expanded conference campus, expected to continue for the next 4 years. Brant's base is Cameo Beverly Hills.",
    updatedInVersion: 4,
    recordedAt: "2026-12-23T18:00:00-05:00",
  },
};

const EDGE_UPDATES_BY_VERSION: Record<
  number,
  Record<string, { label: string; summary: string; updatedInVersion: number; recordedAt: string }>
> = {
  4: {
    "e-milken-waldorf-bh": {
      label: "uses conference campus hotel",
      summary:
        "Milken Institute booked out the entire Waldorf Astoria Beverly Hills as part of its expanded conference campus. Sessions remain on that campus.",
      updatedInVersion: 4,
      recordedAt: "2026-12-23T18:00:00-05:00",
    },
    "e-opp-milken-waldorf": {
      label: "campus hotel booked out",
      summary:
        "Waldorf Astoria Beverly Hills is booked out by Milken Institute. The booked stay is Cameo Beverly Hills.",
      updatedInVersion: 4,
      recordedAt: "2026-12-23T18:00:00-05:00",
    },
    "e-brant-opp-milken": {
      label: "pursues",
      summary: "Milken speaking route is still open. The Beverly Hills stay is booked at Cameo Beverly Hills.",
      updatedInVersion: 4,
      recordedAt: "2026-12-23T18:00:00-05:00",
    },
  },
  7: {
    "e-brant-ac": {
      label: "booked outbound travel on",
      summary: "Davos outbound AC 880 is booked. Milken outbound AC 787 is booked. Returns not booked.",
      updatedInVersion: 7,
      recordedAt: "2026-12-24T18:00:00-05:00",
    },
    "e-brant-opp-milken": {
      label: "pursues",
      summary:
        "Milken speaking route is still open. The Beverly Hills stay is booked at Cameo Beverly Hills. Outbound AC 787 is booked.",
      updatedInVersion: 7,
      recordedAt: "2026-12-24T18:00:00-05:00",
    },
  },
  8: {
    "e-brant-opp-davos": {
      label: "pursues",
      summary: "Davos side-event speaking route. Enquiries sent Dec 24–25, 2026; replies in discussion.",
      updatedInVersion: 8,
      recordedAt: "2026-12-27T15:00:00-05:00",
    },
    "e-brant-opp-milken": {
      label: "pursues",
      summary: "Milken speaker enquiry sent Dec 24, 2026. Stay and outbound flight are booked. Return not booked.",
      updatedInVersion: 8,
      recordedAt: "2026-12-27T15:00:00-05:00",
    },
    "e-brant-opp-sr": {
      label: "pursues",
      summary: "SuperReturn speaker enquiry sent Dec 24, 2026. Follow up in early January.",
      updatedInVersion: 8,
      recordedAt: "2026-12-27T15:00:00-05:00",
    },
    "e-michaela-sr": {
      label: "speaker contact for",
      summary: "Primary SuperReturn speaker contact. Enquiry sent Dec 24, 2026; out of office until Jan 5, 2027.",
      updatedInVersion: 8,
      recordedAt: "2026-12-27T15:00:00-05:00",
    },
    "e-brant-opp-fii": {
      label: "pursues",
      summary: "FII10 speaking slot. In discussion. Program team has the speaker bio as of Dec 27, 2026.",
      updatedInVersion: 8,
      recordedAt: "2026-12-27T15:00:00-05:00",
    },
    "e-brant-opp-miami": {
      label: "pursues",
      summary: "FII PRIORITY Miami speaking slot. In discussion. Program team has the speaker bio as of Dec 27, 2026.",
      updatedInVersion: 8,
      recordedAt: "2026-12-27T15:00:00-05:00",
    },
    "e-brant-ac": {
      label: "booked outbound travel on",
      summary:
        "Davos outbound AC 880 is booked. Milken outbound AC 787 is booked. Davos return planned for Jan 22 and Milken return planned for May 6; neither return is booked.",
      updatedInVersion: 8,
      recordedAt: "2026-12-27T15:00:00-05:00",
    },
  },
  9: {
    "e-brant-ac": {
      label: "booked travel on",
      summary:
        "Davos AC 880 outbound and AC 881 return are booked. Milken outbound AC 787 is booked. Milken return planned for May 6; not booked.",
      updatedInVersion: 9,
      recordedAt: "2027-01-02T12:00:00-05:00",
    },
  },
};

function latestVersionedUpdate<T>(table: Record<number, T>, graphVersion: number): T | undefined {
  let chosen: T | undefined;
  let chosenVersion = 0;
  for (const [key, value] of Object.entries(table)) {
    const version = Number(key);
    if (version <= graphVersion && version >= chosenVersion) {
      chosen = value;
      chosenVersion = version;
    }
  }
  return chosen;
}

const FII_OPP_BY_VERSION: Record<number, { role: string; summary: string; updatedInVersion: number; recordedAt: string }> = {
  5: {
    role: "Outreach sent",
    summary:
      "Membership and session enquiry sent Dec 24, 2026 to FII Institute covering both Miami and Riyadh; awaiting reply.",
    updatedInVersion: 5,
    recordedAt: "2026-12-24T08:00:00-05:00",
  },
  6: {
    role: "In discussion",
    summary:
      "Membership Team replied Dec 24, 2026. Speaking is separate from membership. Speaker bio sent; Individual Membership application queued. Await Program team feedback.",
    updatedInVersion: 6,
    recordedAt: "2026-12-24T12:00:00-05:00",
  },
  8: {
    role: "In discussion",
    summary:
      "Dec 27, 2026: Membership Team shared the speaker bio with the Program team, who will be in touch if there is a suitable opportunity. Membership application still to be completed.",
    updatedInVersion: 8,
    recordedAt: "2026-12-27T15:00:00-05:00",
  },
};

const MIAMI_OPP_BY_VERSION: Record<number, { role: string; summary: string; updatedInVersion: number; recordedAt: string }> = {
  6: {
    role: "In discussion",
    summary:
      "Membership Team replied Dec 24, 2026. One calendar-year membership covers Miami, PRIORITY Europe, PRIORITY Asia, and FII10. Speaker bio sent; application queued.",
    updatedInVersion: 6,
    recordedAt: "2026-12-24T12:00:00-05:00",
  },
  8: {
    role: "In discussion",
    summary:
      "Dec 27, 2026: Membership Team shared the speaker bio with the Program team, who will be in touch if there is a suitable opportunity. Membership application still to be completed.",
    updatedInVersion: 8,
    recordedAt: "2026-12-27T15:00:00-05:00",
  },
};

const MIAMI_EVENT_BY_VERSION: Record<number, { summary: string; updatedInVersion: number; recordedAt: string }> = {
  6: {
    summary:
      "Mar 31 – Apr 2, 2027. Miami Beach. Faena Hotel & Forum. Theme: The New Era: Power Shift. In discussion after the Dec 24, 2026 Membership Team reply.",
    updatedInVersion: 6,
    recordedAt: "2026-12-24T12:00:00-05:00",
  },
};

const FII_EVENT_BY_VERSION: Record<number, { summary: string; updatedInVersion: number; recordedAt: string }> = {
  6: {
    summary:
      "Oct 25–28, 2027. Riyadh. In discussion after the Dec 24, 2026 Membership Team reply. Flagship access is limited to Officials, active Members, Strategic Partners, and Speakers.",
    updatedInVersion: 6,
    recordedAt: "2026-12-24T12:00:00-05:00",
  },
};

const FII_ORG_BY_VERSION: Record<
  number,
  { summary: string; eventIds: EventId[]; updatedInVersion: number; recordedAt: string }
> = {
  5: {
    summary: "FII Institute. Hosts FII PRIORITY Miami (Mar 31 – Apr 2, 2027) and FII10 in Riyadh (Oct 25–28, 2027).",
    eventIds: ["miami", "fii"],
    updatedInVersion: 5,
    recordedAt: "2026-12-24T08:00:00-05:00",
  },
};

const BRANT_BY_VERSION: Record<number, { eventIds: EventId[]; updatedInVersion: number; recordedAt: string }> = {
  5: {
    eventIds: [...EVENT_IDS, "miami", "adfw-2026"],
    updatedInVersion: 5,
    recordedAt: "2026-12-24T08:00:00-05:00",
  },
};

const HUB71_BY_VERSION: Record<number, { eventIds: EventId[]; summary: string; updatedInVersion: number; recordedAt: string }> = {
  5: {
    eventIds: ["adfw-2026", "miami", "fii"],
    summary:
      "Growth Stage with Hub71 at ADFW 2026, Dec 8. Also a Gulf / deep-tech bridge for FII PRIORITY Miami and FII10.",
    updatedInVersion: 5,
    recordedAt: "2026-12-24T08:00:00-05:00",
  },
};

const FII_MEM_CONTACT_HISTORY: Record<number, { summary: string; updatedInVersion: number; recordedAt: string }> = {
  2: {
    summary: "No prior correspondence. Attendance is primarily through FII Institute Membership Community.",
    updatedInVersion: 2,
    recordedAt: "2026-12-20T18:00:00-05:00",
  },
  5: {
    summary:
      "Membership and session enquiry sent Dec 24, 2026 covering Miami and Riyadh. Attendance is primarily through FII Institute Membership Community. Same annual membership covers FII PRIORITY Miami 2027.",
    updatedInVersion: 5,
    recordedAt: "2026-12-24T08:00:00-05:00",
  },
  6: {
    summary:
      "In discussion after the Dec 24, 2026 Membership Team reply. One calendar-year membership covers Miami, PRIORITY Europe, PRIORITY Asia, and FII10. Speaking is separate from membership.",
    updatedInVersion: 6,
    recordedAt: "2026-12-24T12:00:00-05:00",
  },
  8: {
    summary:
      "Dec 27, 2026: speaker bio shared with the Program team, who will be in touch if there is a suitable opportunity. Membership application still to be completed.",
    updatedInVersion: 8,
    recordedAt: "2026-12-27T15:00:00-05:00",
  },
};

const FII_MIAMI_MEM_BY_VERSION: Record<number, { summary: string; updatedInVersion: number; recordedAt: string }> = {
  6: {
    summary:
      "In discussion. Individual Membership application on membership.fii-institute.org is queued to finish. Speaking is separate from membership.",
    updatedInVersion: 6,
    recordedAt: "2026-12-24T12:00:00-05:00",
  },
};

function materializeNode(item: OppNode, graphVersion: number): OppNode {
  if (item.id === "opp:milken") {
    const update = latestVersionedUpdate(MILKEN_OPP_BY_VERSION, graphVersion);
    return update ? { ...item, ...update } : item;
  }
  if (item.id === "opp:davos") {
    const update = latestVersionedUpdate(DAVOS_OPP_BY_VERSION, graphVersion);
    if (update) return { ...item, ...update };
  }
  if (item.id === "opp:superreturn") {
    const update = latestVersionedUpdate(SUPERRETURN_OPP_BY_VERSION, graphVersion);
    if (update) return { ...item, ...update };
  }
  if (item.id === "org:waldorf-bh" && graphVersion >= 4) {
    return { ...item, ...WALDORF_BH_BY_VERSION[4] };
  }
  if (item.id === "org:air-canada") {
    const update = latestVersionedUpdate(AIR_CANADA_BY_VERSION, graphVersion);
    if (update) return { ...item, ...update };
  }
  if (item.id === "opp:fii") {
    const update = latestVersionedUpdate(FII_OPP_BY_VERSION, graphVersion);
    if (update) return { ...item, ...update };
  }
  if (item.id === "opp:miami") {
    const update = latestVersionedUpdate(MIAMI_OPP_BY_VERSION, graphVersion);
    if (update) return { ...item, ...update };
  }
  if (item.id === "event:miami") {
    const update = latestVersionedUpdate(MIAMI_EVENT_BY_VERSION, graphVersion);
    if (update) return { ...item, ...update };
  }
  if (item.id === "event:fii") {
    const update = latestVersionedUpdate(FII_EVENT_BY_VERSION, graphVersion);
    if (update) return { ...item, ...update };
  }
  if (item.id === "org:fii") {
    const update = latestVersionedUpdate(FII_ORG_BY_VERSION, graphVersion);
    if (update) return { ...item, ...update };
  }
  if (item.id === "person:brant") {
    const update = latestVersionedUpdate(BRANT_BY_VERSION, graphVersion);
    if (update) return { ...item, ...update };
  }
  if (item.id === "org:hub71") {
    const update = latestVersionedUpdate(HUB71_BY_VERSION, graphVersion);
    if (update) return { ...item, ...update };
  }
  if (item.id === "person:c-fii-mem") {
    const update = latestVersionedUpdate(FII_MEM_CONTACT_HISTORY, graphVersion);
    if (update) return { ...item, ...update };
  }
  if (item.id === "person:c-fii-miami-mem") {
    const update = latestVersionedUpdate(FII_MIAMI_MEM_BY_VERSION, graphVersion);
    if (update) return { ...item, ...update };
  }
  return { ...item, updatedInVersion: Math.min(item.updatedInVersion, graphVersion) };
}

function materializeEdge(item: OppEdge, graphVersion: number): OppEdge {
  let chosen: { label: string; summary: string; updatedInVersion: number; recordedAt: string } | undefined;
  let chosenVersion = 0;
  for (const [key, updates] of Object.entries(EDGE_UPDATES_BY_VERSION)) {
    const version = Number(key);
    const update = updates[item.id];
    if (update && version <= graphVersion && version >= chosenVersion) {
      chosen = update;
      chosenVersion = version;
    }
  }
  if (chosen && chosenVersion >= 8) return { ...item, ...chosen };
  if (item.id === "e-brant-fii" && graphVersion < 6) {
    return {
      ...item,
      summary:
        "Oct 25–28, 2027. Role at the event: Invitation/curation primarily through FII Institute Membership Community or strategic partners; no public speaker form.",
    };
  }
  if (item.id === "e-brant-opp-fii" && graphVersion >= 6) {
    return {
      ...item,
      summary: "FII10 speaking slot. In discussion after the Dec 24, 2026 Membership Team reply and speaker bio.",
      updatedInVersion: 6,
      recordedAt: "2026-12-24T12:00:00-05:00",
    };
  }
  if (item.id === "e-brant-opp-fii" && graphVersion >= 5) {
    return {
      ...item,
      summary: "FII10 speaking slot. Outreach sent Dec 24, 2026; awaiting reply.",
      updatedInVersion: 5,
      recordedAt: "2026-12-24T08:00:00-05:00",
    };
  }
  if (item.id === "e-contact-c-fii-mem" && graphVersion >= 6) {
    return {
      ...item,
      summary:
        "FII Institute — Membership Community. In discussion after the Dec 24, 2026 reply covering Miami and Riyadh.",
      updatedInVersion: 6,
      recordedAt: "2026-12-24T12:00:00-05:00",
    };
  }
  if (item.id === "e-contact-c-fii-mem" && graphVersion >= 5) {
    return {
      ...item,
      summary:
        "FII Institute — Membership Community. Membership and session enquiry sent Dec 24, 2026 covering Miami and Riyadh.",
      updatedInVersion: 5,
      recordedAt: "2026-12-24T08:00:00-05:00",
    };
  }
  if (graphVersion >= 6 && item.id === "e-brant-miami") {
    return {
      ...item,
      summary: "Mar 31 – Apr 2, 2027. In discussion after the Dec 24, 2026 Membership Team reply.",
      updatedInVersion: 6,
      recordedAt: "2026-12-24T12:00:00-05:00",
    };
  }
  if (graphVersion >= 6 && item.id === "e-brant-opp-miami") {
    return {
      ...item,
      summary: "FII PRIORITY Miami speaking slot. In discussion; speaker bio sent Dec 24, 2026.",
      updatedInVersion: 6,
      recordedAt: "2026-12-24T12:00:00-05:00",
    };
  }
  if (graphVersion >= 6 && item.id === "e-contact-c-fii-miami-mem") {
    return {
      ...item,
      summary: "FII Institute Membership Community. In discussion; Individual Membership application queued.",
      updatedInVersion: 6,
      recordedAt: "2026-12-24T12:00:00-05:00",
    };
  }
  if (graphVersion >= 6 && (item.id === "e-ledger-l-fii-outreach-miami" || item.id === "e-ledger-l-fii-outreach-fii")) {
    return {
      ...item,
      summary: "FII Institute Membership Team. Reply received the same day.",
      updatedInVersion: 6,
      recordedAt: "2026-12-24T12:00:00-05:00",
    };
  }
  if (!chosen) return item;
  return { ...item, ...chosen };
}

export function graphAtVersion(version: number): GraphSnapshot {
  const graphVersion = Math.min(LATEST_GRAPH_VERSION, Math.max(1, version));
  const nodes = OPP_NODES.filter((item) => item.introducedInVersion <= graphVersion).map((item) =>
    materializeNode(item, graphVersion),
  );
  const ids = new Set(nodes.map((item) => item.id));
  const edges = OPP_EDGES.filter(
    (item) => item.introducedInVersion <= graphVersion && ids.has(item.from) && ids.has(item.to),
  ).map((item) => materializeEdge(item, graphVersion));
  return {
    schemaVersion: GRAPH_SCHEMA_VERSION,
    graphVersion,
    version: versionRecord(graphVersion),
    nodes,
    edges,
  };
}

export function nodeById(id: string, version = LATEST_GRAPH_VERSION): OppNode | undefined {
  return graphAtVersion(version).nodes.find((item) => item.id === id);
}

export function isChangedInVersion(item: { introducedInVersion: number; updatedInVersion: number }, version: number): boolean {
  return item.introducedInVersion === version || item.updatedInVersion === version;
}

export function directedLabel(edge: OppEdge, nodes: OppNode[]): string {
  const from = nodes.find((node) => node.id === edge.from)?.label ?? edge.from;
  const to = nodes.find((node) => node.id === edge.to)?.label ?? edge.to;
  return `${from} → ${to}`;
}

export function exportGraphPayload(version = LATEST_GRAPH_VERSION) {
  const snapshot = graphAtVersion(version);
  return {
    schemaVersion: GRAPH_SCHEMA_VERSION,
    graphVersion: snapshot.graphVersion,
    versions: GRAPH_VERSIONS,
    nodes: snapshot.nodes,
    edges: snapshot.edges,
  };
}
