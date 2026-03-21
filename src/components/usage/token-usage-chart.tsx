"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { useUsageStore } from "@/stores/usage-store";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  chartColors,
  chartTooltipStyle,
  chartGridStyle,
  chartAxisStyle,
} from "@/lib/chart-theme";
import { BarChart3 } from "lucide-react";

function formatTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return n.toString();
}

export function TokenUsageChart() {
  const getDailySummaries = useUsageStore((s) => s.getDailySummaries);
  const data = getDailySummaries();

  const formatted = data.map((d) => ({
    ...d,
    date: d.date.slice(5),
  }));

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="h-4 w-4 text-[var(--accent-cyan)]" />
        <h3 className="text-sm font-semibold text-foreground">
          Token Usage Over Time
        </h3>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={formatted}>
          <CartesianGrid {...chartGridStyle} />
          <XAxis dataKey="date" {...chartAxisStyle} tickLine={false} />
          <YAxis
            {...chartAxisStyle}
            tickLine={false}
            tickFormatter={formatTokens}
          />
          <Tooltip
            {...chartTooltipStyle}
            formatter={(value, name) => [
              formatTokens(Number(value)),
              String(name ?? "")
                .charAt(0)
                .toUpperCase() + String(name ?? "").slice(1),
            ]}
          />
          <Legend wrapperStyle={{ fontSize: "11px", color: "#737373" }} />
          <Area
            type="monotone"
            dataKey="haiku"
            stackId="1"
            stroke={chartColors.haiku}
            fill={chartColors.haiku}
            fillOpacity={0.3}
            name="Haiku"
          />
          <Area
            type="monotone"
            dataKey="sonnet"
            stackId="1"
            stroke={chartColors.sonnet}
            fill={chartColors.sonnet}
            fillOpacity={0.3}
            name="Sonnet"
          />
          <Area
            type="monotone"
            dataKey="opus"
            stackId="1"
            stroke={chartColors.opus}
            fill={chartColors.opus}
            fillOpacity={0.3}
            name="Opus"
          />
        </AreaChart>
      </ResponsiveContainer>
    </GlassPanel>
  );
}
