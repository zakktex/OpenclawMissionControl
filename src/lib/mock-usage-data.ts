import type {
  UsageRecord,
  CostAlert,
  ModelRoute,
  UsageBudget,
  ModelTier,
} from "@/types/usage";

const agents = [
  "Jarvis",
  "Research Agent",
  "Client Manager",
  "Outreach Agent",
  "Task Runner",
];
const models: ModelTier[] = ["haiku", "sonnet", "opus"];

const agentModels: Record<string, ModelTier> = {
  Jarvis: "sonnet",
  "Research Agent": "sonnet",
  "Client Manager": "sonnet",
  "Outreach Agent": "haiku",
  "Task Runner": "haiku",
};

const pricing: Record<ModelTier, { input: number; output: number }> = {
  haiku: { input: 0.25 / 1_000_000, output: 1.25 / 1_000_000 },
  sonnet: { input: 3 / 1_000_000, output: 15 / 1_000_000 },
  opus: { input: 15 / 1_000_000, output: 75 / 1_000_000 },
};

function generateRecords(): UsageRecord[] {
  const records: UsageRecord[] = [];
  let id = 1;
  const now = new Date("2026-03-21T00:00:00Z");

  for (let day = 13; day >= 0; day--) {
    const date = new Date(now);
    date.setDate(date.getDate() - day);
    const dateStr = date.toISOString().split("T")[0];

    for (const agent of agents) {
      const model = agentModels[agent];
      const sessionsToday = Math.floor(Math.random() * 4) + 1;

      for (let s = 0; s < sessionsToday; s++) {
        const inputTokens = Math.floor(Math.random() * 8000) + 1000;
        const outputTokens = Math.floor(Math.random() * 4000) + 500;
        const cost =
          inputTokens * pricing[model].input +
          outputTokens * pricing[model].output;

        records.push({
          id: `u${id++}`,
          date: dateStr,
          agentName: agent,
          model,
          inputTokens,
          outputTokens,
          cost: Math.round(cost * 10000) / 10000,
        });
      }
    }
  }

  return records;
}

export const mockRecords = generateRecords();

export const mockAlerts: CostAlert[] = [
  {
    id: "ca1",
    type: "threshold",
    message: "Daily spend exceeded $4.00 threshold",
    severity: "warning",
    triggeredAt: "2026-03-20T18:00:00Z",
    acknowledged: false,
  },
  {
    id: "ca2",
    type: "spike",
    message: "Research Agent usage spiked 3x above average in the last 2 hours",
    severity: "critical",
    triggeredAt: "2026-03-20T14:30:00Z",
    acknowledged: false,
  },
  {
    id: "ca3",
    type: "budget",
    message: "Monthly budget at 72% with 10 days remaining",
    severity: "info",
    triggeredAt: "2026-03-19T09:00:00Z",
    acknowledged: true,
  },
];

export const mockRoutes: ModelRoute[] = [
  {
    agentName: "Jarvis",
    defaultModel: "sonnet",
    fallbackModel: "haiku",
    maxTokensPerSession: 16000,
    reason: "General assistant — needs good reasoning but not max capability",
  },
  {
    agentName: "Research Agent",
    defaultModel: "sonnet",
    fallbackModel: "haiku",
    maxTokensPerSession: 32000,
    reason: "Research tasks require strong analysis and synthesis",
  },
  {
    agentName: "Client Manager",
    defaultModel: "sonnet",
    maxTokensPerSession: 16000,
    reason: "CRM operations need reliable document understanding",
  },
  {
    agentName: "Outreach Agent",
    defaultModel: "haiku",
    maxTokensPerSession: 8000,
    reason: "Email drafting is simple — Haiku is cost-efficient here",
  },
  {
    agentName: "Task Runner",
    defaultModel: "haiku",
    maxTokensPerSession: 8000,
    reason: "Automation tasks are structured — minimal reasoning needed",
  },
];

export const mockBudget: UsageBudget = {
  dailyLimit: 5.0,
  monthlyLimit: 100.0,
  currentDailySpend: 3.52,
  currentMonthlySpend: 72.18,
};
