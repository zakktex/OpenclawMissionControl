"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { useUsageStore } from "@/stores/usage-store";
import { Coins, Zap, TrendingUp, PieChart } from "lucide-react";
import { cn } from "@/lib/utils";

function formatTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export function UsageSummaryBar() {
  const getTotalTokens = useUsageStore((s) => s.getTotalTokens);
  const getTotalCost = useUsageStore((s) => s.getTotalCost);
  const getDailySummaries = useUsageStore((s) => s.getDailySummaries);
  const budget = useUsageStore((s) => s.budget);

  const totalTokens = getTotalTokens();
  const totalCost = getTotalCost();
  const summaries = getDailySummaries();
  const dailyAvg = summaries.length > 0 ? totalCost / summaries.length : 0;
  const budgetPct =
    budget.monthlyLimit > 0
      ? (budget.currentMonthlySpend / budget.monthlyLimit) * 100
      : 0;

  const metrics = [
    {
      label: "Total Tokens",
      value: formatTokens(totalTokens),
      icon: <Zap className="h-4 w-4" />,
      color: "text-[var(--accent-cyan)]",
    },
    {
      label: "Total Cost",
      value: `$${totalCost.toFixed(2)}`,
      icon: <Coins className="h-4 w-4" />,
      color: "text-[var(--accent-green)]",
    },
    {
      label: "Daily Average",
      value: `$${dailyAvg.toFixed(2)}`,
      icon: <TrendingUp className="h-4 w-4" />,
      color: "text-[var(--accent-amber)]",
    },
    {
      label: "Budget Used",
      value: `${budgetPct.toFixed(0)}%`,
      icon: <PieChart className="h-4 w-4" />,
      color: cn(
        budgetPct < 70
          ? "text-[var(--accent-green)]"
          : budgetPct < 90
            ? "text-[var(--accent-amber)]"
            : "text-[var(--accent-red)]",
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((m) => (
        <GlassCard key={m.label} hover={false}>
          <div className="flex items-center gap-2 mb-1">
            <span className={m.color}>{m.icon}</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
              {m.label}
            </span>
          </div>
          <p className={cn("text-xl font-semibold font-mono", m.color)}>
            {m.value}
          </p>
        </GlassCard>
      ))}
    </div>
  );
}
