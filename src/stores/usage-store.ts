import { create } from "zustand";
import type {
  UsageRecord,
  DailyUsageSummary,
  AgentUsageSummary,
  CostAlert,
  ModelRoute,
  UsageBudget,
  ModelTier,
} from "@/types/usage";
import {
  mockRecords,
  mockAlerts,
  mockRoutes,
  mockBudget,
} from "@/lib/mock-usage-data";

const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

interface UsageStore {
  records: UsageRecord[];
  alerts: CostAlert[];
  routes: ModelRoute[];
  budget: UsageBudget;
  selectedPeriod: "7d" | "14d" | "30d";

  setPeriod: (period: "7d" | "14d" | "30d") => void;
  acknowledgeAlert: (alertId: string) => void;

  getDailySummaries: () => DailyUsageSummary[];
  getAgentSummaries: () => AgentUsageSummary[];
  getModelBreakdown: () => Record<ModelTier, { tokens: number; cost: number }>;
  getTotalCost: () => number;
  getTotalTokens: () => number;
}

const periodDays = { "7d": 7, "14d": 14, "30d": 30 };

export const useUsageStore = create<UsageStore>((set, get) => ({
  records: isDemoMode ? mockRecords : [],
  alerts: isDemoMode ? mockAlerts : [],
  routes: isDemoMode ? mockRoutes : [],
  budget: isDemoMode
    ? mockBudget
    : {
        dailyLimit: 5,
        monthlyLimit: 100,
        currentDailySpend: 0,
        currentMonthlySpend: 0,
      },
  selectedPeriod: "14d",

  setPeriod: (period) => set({ selectedPeriod: period }),

  acknowledgeAlert: (alertId) =>
    set((s) => ({
      alerts: s.alerts.map((a) =>
        a.id === alertId ? { ...a, acknowledged: true } : a,
      ),
    })),

  getDailySummaries: () => {
    const { records, selectedPeriod } = get();
    const days = periodDays[selectedPeriod];
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffStr = cutoff.toISOString().split("T")[0];

    const filtered = records.filter((r) => r.date >= cutoffStr);
    const byDate = new Map<string, DailyUsageSummary>();

    for (const r of filtered) {
      const existing = byDate.get(r.date) || {
        date: r.date,
        totalTokens: 0,
        totalCost: 0,
        haiku: 0,
        sonnet: 0,
        opus: 0,
      };
      const tokens = r.inputTokens + r.outputTokens;
      existing.totalTokens += tokens;
      existing.totalCost += r.cost;
      existing[r.model] += tokens;
      byDate.set(r.date, existing);
    }

    return Array.from(byDate.values()).sort((a, b) =>
      a.date.localeCompare(b.date),
    );
  },

  getAgentSummaries: () => {
    const { records, selectedPeriod } = get();
    const days = periodDays[selectedPeriod];
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffStr = cutoff.toISOString().split("T")[0];

    const filtered = records.filter((r) => r.date >= cutoffStr);
    const byAgent = new Map<string, AgentUsageSummary>();

    for (const r of filtered) {
      const existing = byAgent.get(r.agentName) || {
        agentName: r.agentName,
        model: r.model,
        totalTokens: 0,
        totalCost: 0,
        sessionCount: 0,
      };
      existing.totalTokens += r.inputTokens + r.outputTokens;
      existing.totalCost += r.cost;
      existing.sessionCount += 1;
      byAgent.set(r.agentName, existing);
    }

    return Array.from(byAgent.values()).sort(
      (a, b) => b.totalCost - a.totalCost,
    );
  },

  getModelBreakdown: () => {
    const { records, selectedPeriod } = get();
    const days = periodDays[selectedPeriod];
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffStr = cutoff.toISOString().split("T")[0];

    const filtered = records.filter((r) => r.date >= cutoffStr);
    const result: Record<ModelTier, { tokens: number; cost: number }> = {
      haiku: { tokens: 0, cost: 0 },
      sonnet: { tokens: 0, cost: 0 },
      opus: { tokens: 0, cost: 0 },
    };

    for (const r of filtered) {
      result[r.model].tokens += r.inputTokens + r.outputTokens;
      result[r.model].cost += r.cost;
    }

    return result;
  },

  getTotalCost: () => {
    const summaries = get().getDailySummaries();
    return summaries.reduce((sum, s) => sum + s.totalCost, 0);
  },

  getTotalTokens: () => {
    const summaries = get().getDailySummaries();
    return summaries.reduce((sum, s) => sum + s.totalTokens, 0);
  },
}));
