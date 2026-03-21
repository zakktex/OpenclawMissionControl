export const chartColors = {
  haiku: "#22c55e",
  sonnet: "#06b6d4",
  opus: "#f59e0b",
} as const;

export const chartTooltipStyle = {
  contentStyle: {
    background: "rgba(0, 0, 0, 0.85)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    borderRadius: "8px",
    fontSize: "12px",
    color: "#e5e5e5",
  },
  labelStyle: { color: "#e5e5e5" },
} as const;

export const chartGridStyle = {
  stroke: "rgba(255, 255, 255, 0.08)",
  strokeDasharray: "3 3",
} as const;

export const chartAxisStyle = {
  tick: { fill: "#737373", fontSize: 11 },
  axisLine: { stroke: "rgba(255, 255, 255, 0.08)" },
} as const;
