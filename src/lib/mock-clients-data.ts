import type {
  ClientProfile,
  TimelineEvent,
  ClientDocument,
} from "@/types/clients";

export const mockClients: ClientProfile[] = [
  {
    id: "c1",
    slug: "acme-corp",
    companyName: "Acme Corp",
    status: "active",
    contacts: [
      {
        name: "John Davis",
        role: "VP Engineering",
        email: "john@acmecorp.io",
        primary: true,
      },
      {
        name: "Sarah Kim",
        role: "Product Manager",
        email: "sarah@acmecorp.io",
        primary: false,
      },
    ],
    tags: ["enterprise", "saas", "priority"],
    industry: "Software",
    website: "https://acmecorp.io",
    notes:
      "Key enterprise client. Renewed annual contract in Q1 2026. Interested in expanding to 3 additional teams.",
    createdAt: "2025-09-15T00:00:00Z",
    updatedAt: "2026-03-18T00:00:00Z",
  },
  {
    id: "c2",
    slug: "novatech",
    companyName: "NovaTech",
    status: "active",
    contacts: [
      {
        name: "Marcus Chen",
        role: "CTO",
        email: "marcus@novatech.dev",
        primary: true,
      },
      {
        name: "Elena Rodriguez",
        role: "Engineering Lead",
        email: "elena@novatech.dev",
        primary: false,
      },
    ],
    tags: ["startup", "ai", "fast-mover"],
    industry: "AI/ML",
    website: "https://novatech.dev",
    notes:
      "Fast-growing AI startup. Very technical team. Interested in custom agent workflows.",
    createdAt: "2026-01-10T00:00:00Z",
    updatedAt: "2026-03-20T00:00:00Z",
  },
  {
    id: "c3",
    slug: "bluesky-ventures",
    companyName: "BlueSky Ventures",
    status: "prospect",
    contacts: [
      {
        name: "Sarah Chen",
        role: "CTO",
        email: "sarah@blueskyventures.com",
        primary: true,
      },
      {
        name: "Mike Rodriguez",
        role: "VP Engineering",
        email: "mike@blueskyventures.com",
        primary: false,
      },
    ],
    tags: ["prospect", "devtools", "series-b"],
    industry: "Developer Tools",
    website: "https://blueskyventures.com",
    notes:
      "Series B funded ($12M Nov 2025). Strong product-market fit in developer tools space. Initial call went well.",
    createdAt: "2026-03-15T00:00:00Z",
    updatedAt: "2026-03-19T00:00:00Z",
  },
  {
    id: "c4",
    slug: "meridian-group",
    companyName: "Meridian Group",
    status: "active",
    contacts: [
      {
        name: "David Park",
        role: "Director of Operations",
        email: "david@meridiangroup.io",
        primary: true,
      },
    ],
    tags: ["consulting", "enterprise"],
    industry: "Consulting",
    website: "https://meridiangroup.io",
    notes:
      "Consulting firm. Proposal sent for Tier B pricing. Follow-up scheduled for March 22.",
    createdAt: "2026-02-20T00:00:00Z",
    updatedAt: "2026-03-18T00:00:00Z",
  },
  {
    id: "c5",
    slug: "quantum-labs",
    companyName: "Quantum Labs",
    status: "inactive",
    contacts: [
      {
        name: "Alex Thompson",
        role: "CEO",
        email: "alex@quantumlabs.co",
        primary: true,
      },
      {
        name: "Priya Patel",
        role: "Head of Research",
        email: "priya@quantumlabs.co",
        primary: false,
      },
    ],
    tags: ["research", "quantum"],
    industry: "Research",
    notes:
      "Paused engagement after Q4 2025 budget review. May re-engage in Q3 2026.",
    createdAt: "2025-06-01T00:00:00Z",
    updatedAt: "2025-12-15T00:00:00Z",
  },
];

export const mockTimeline: TimelineEvent[] = [
  {
    id: "tl1",
    clientId: "c1",
    type: "email_sent",
    title: "Follow-up email after demo call",
    description:
      "Sent recap of demo features discussed and next steps for onboarding.",
    agentName: "Outreach Agent",
    timestamp: "2026-03-20T09:15:00Z",
  },
  {
    id: "tl2",
    clientId: "c1",
    type: "meeting",
    title: "Demo call with engineering team",
    description:
      "45-min demo covering agent workflows, memory system, and integration points.",
    timestamp: "2026-03-18T14:00:00Z",
  },
  {
    id: "tl3",
    clientId: "c1",
    type: "task_completed",
    title: "Prepared demo environment",
    description:
      "Set up sandbox environment with sample agents and test data for Acme demo.",
    agentName: "Task Runner",
    timestamp: "2026-03-17T10:00:00Z",
  },
  {
    id: "tl4",
    clientId: "c1",
    type: "email_received",
    title: "Contract renewal confirmation",
    description:
      "John confirmed annual contract renewal with expanded team access.",
    timestamp: "2026-03-10T11:30:00Z",
  },
  {
    id: "tl5",
    clientId: "c2",
    type: "note",
    title: "Meeting notes — integration planning",
    description:
      "Marcus wants custom webhook triggers for their ML pipeline. Elena will provide API specs by EOW.",
    timestamp: "2026-03-20T16:00:00Z",
  },
  {
    id: "tl6",
    clientId: "c2",
    type: "task_completed",
    title: "Updated client memory with project requirements",
    description:
      "Digested latest meeting notes and updated NovaTech client profile.",
    agentName: "Client Manager",
    timestamp: "2026-03-20T07:30:00Z",
  },
  {
    id: "tl7",
    clientId: "c2",
    type: "document_added",
    title: "Added API specification document",
    description:
      "NovaTech provided their internal API docs for integration planning.",
    timestamp: "2026-03-19T09:00:00Z",
  },
  {
    id: "tl8",
    clientId: "c3",
    type: "task_completed",
    title: "Prospect research completed",
    description:
      "Full research report on BlueSky Ventures — company size, tech stack, funding, key contacts.",
    agentName: "Research Agent",
    timestamp: "2026-03-19T16:00:00Z",
  },
  {
    id: "tl9",
    clientId: "c3",
    type: "email_sent",
    title: "Initial outreach email",
    description:
      "Sent introductory email to Sarah Chen referencing their Series B and developer tools focus.",
    agentName: "Outreach Agent",
    timestamp: "2026-03-16T10:00:00Z",
  },
  {
    id: "tl10",
    clientId: "c3",
    type: "email_received",
    title: "Response from Sarah Chen",
    description:
      "Sarah expressed interest. Wants to schedule a 30-min intro call next week.",
    timestamp: "2026-03-17T14:30:00Z",
  },
  {
    id: "tl11",
    clientId: "c4",
    type: "task_completed",
    title: "Proposal sent to Meridian Group",
    description:
      "Consulting proposal with Tier B pricing sent to David. Follow-up scheduled for March 22.",
    agentName: "Outreach Agent",
    timestamp: "2026-03-18T17:00:00Z",
  },
  {
    id: "tl12",
    clientId: "c4",
    type: "meeting",
    title: "Discovery call",
    description:
      "30-min call with David. Discussed operations challenges and how agent automation could help.",
    timestamp: "2026-03-14T11:00:00Z",
  },
  {
    id: "tl13",
    clientId: "c4",
    type: "note",
    title: "Pricing discussion",
    description:
      "David prefers monthly billing. Tier B is a good fit — includes 5 agent slots and priority support.",
    timestamp: "2026-03-15T09:00:00Z",
  },
  {
    id: "tl14",
    clientId: "c5",
    type: "status_change",
    title: "Client marked as inactive",
    description:
      "Engagement paused due to Q4 budget review. Re-evaluate in Q3 2026.",
    timestamp: "2025-12-15T00:00:00Z",
  },
  {
    id: "tl15",
    clientId: "c5",
    type: "meeting",
    title: "Quarterly review meeting",
    description:
      "Discussed research collaboration progress. Budget constraints raised by Alex.",
    timestamp: "2025-12-10T15:00:00Z",
  },
  {
    id: "tl16",
    clientId: "c1",
    type: "note",
    title: "Expansion opportunity",
    description:
      "John mentioned 3 additional teams want access. Could be a significant upsell opportunity.",
    timestamp: "2026-03-18T15:30:00Z",
  },
];

export const mockDocuments: ClientDocument[] = [
  {
    id: "d1",
    clientId: "c1",
    name: "Acme_Contract_2026.pdf",
    type: "pdf",
    size: "2.4 MB",
    addedAt: "2026-03-10T00:00:00Z",
    status: "digested",
  },
  {
    id: "d2",
    clientId: "c1",
    name: "demo_requirements.md",
    type: "md",
    size: "12 KB",
    addedAt: "2026-03-16T00:00:00Z",
    status: "digested",
  },
  {
    id: "d3",
    clientId: "c2",
    name: "NovaTech_API_Spec.pdf",
    type: "pdf",
    size: "1.8 MB",
    addedAt: "2026-03-19T00:00:00Z",
    status: "pending",
  },
  {
    id: "d4",
    clientId: "c2",
    name: "integration_notes.md",
    type: "md",
    size: "8 KB",
    addedAt: "2026-03-20T00:00:00Z",
    status: "digested",
  },
  {
    id: "d5",
    clientId: "c3",
    name: "BlueSky_Research_Report.md",
    type: "md",
    size: "15 KB",
    addedAt: "2026-03-19T00:00:00Z",
    status: "digested",
  },
  {
    id: "d6",
    clientId: "c4",
    name: "Meridian_Proposal_TierB.pdf",
    type: "pdf",
    size: "890 KB",
    addedAt: "2026-03-18T00:00:00Z",
    status: "digested",
  },
  {
    id: "d7",
    clientId: "c4",
    name: "discovery_call_transcript.doc",
    type: "doc",
    size: "45 KB",
    addedAt: "2026-03-14T00:00:00Z",
    status: "digested",
  },
];
