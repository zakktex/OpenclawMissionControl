export type ModelTier = "opus" | "sonnet" | "haiku";

export interface UsageRecord {
  id: string;
  date: string;
  agentName: string;
  model: ModelTier;
  inputTokens: number;
  outputTokens: number;
  cost: number;
}

export interface DailyUsageSummary {
  date: string;
  totalTokens: number;
  totalCost: number;
  haiku: number;
  sonnet: number;
  opus: number;
}

export interface AgentUsageSummary {
  agentName: string;
  model: ModelTier;
  totalTokens: number;
  totalCost: number;
  sessionCount: number;
}

export interface CostAlert {
  id: string;
  type: "threshold" | "spike" | "budget";
  message: string;
  severity: "info" | "warning" | "critical";
  triggeredAt: string;
  acknowledged: boolean;
}

export interface ModelRoute {
  agentName: string;
  defaultModel: ModelTier;
  fallbackModel?: ModelTier;
  maxTokensPerSession: number;
  reason: string;
}

export interface UsageBudget {
  dailyLimit: number;
  monthlyLimit: number;
  currentDailySpend: number;
  currentMonthlySpend: number;
}
