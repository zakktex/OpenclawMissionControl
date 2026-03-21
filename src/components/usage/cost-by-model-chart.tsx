"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { useUsageStore } from "@/stores/usage-store";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { chartColors, chartTooltipStyle } from "@/lib/chart-theme";
import { PieChart as PieIcon } from "lucide-react";

const MODELS = ["haiku", "sonnet", "opus"] as const;
const MODEL_COLORS = [chartColors.haiku, chartColors.sonnet, chartColors.opus];

export function CostByModelChart() {
  const getModelBreakdown = useUsageStore((s) => s.getModelBreakdown);
  const breakdown = getModelBreakdown();

  const data = MODELS.map((m) => ({
    name: m.charAt(0).toUpperCase() + m.slice(1),
    value: Math.round(breakdown[m].cost * 100) / 100,
  }));

  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-4">
        <PieIcon className="h-4 w-4 text-[var(--accent-cyan)]" />
        <h3 className="text-sm font-semibold text-foreground">Cost by Model</h3>
      </div>

      <div className="relative">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              dataKey="value"
              stroke="none"
            >
              {data.map((_, i) => (
                <Cell
                  key={MODELS[i]}
                  fill={MODEL_COLORS[i]}
                  fillOpacity={0.8}
                />
              ))}
            </Pie>
            <Tooltip
              {...chartTooltipStyle}
              formatter={(value) => [`$${Number(value).toFixed(2)}`, "Cost"]}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="text-lg font-semibold font-mono text-foreground">
              ${total.toFixed(2)}
            </p>
            <p className="text-[10px] text-muted-foreground">total</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4 mt-2">
        {data.map((d, i) => (
          <div key={d.name} className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: MODEL_COLORS[i] }}
            />
            <span className="text-[11px] text-muted-foreground">
              {d.name} (${d.value.toFixed(2)})
            </span>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
