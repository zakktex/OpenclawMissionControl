"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { useUsageStore } from "@/stores/usage-store";
import { Users } from "lucide-react";

function formatTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export function AgentUsageTable() {
  const getAgentSummaries = useUsageStore((s) => s.getAgentSummaries);
  const summaries = getAgentSummaries();

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-4">
        <Users className="h-4 w-4 text-[var(--accent-cyan)]" />
        <h3 className="text-sm font-semibold text-foreground">Agent Usage</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[var(--glass-border)]">
              <th className="text-left py-2 text-muted-foreground font-medium">
                Agent
              </th>
              <th className="text-left py-2 text-muted-foreground font-medium">
                Model
              </th>
              <th className="text-right py-2 text-muted-foreground font-medium">
                Tokens
              </th>
              <th className="text-right py-2 text-muted-foreground font-medium">
                Cost
              </th>
              <th className="text-right py-2 text-muted-foreground font-medium">
                Sessions
              </th>
            </tr>
          </thead>
          <tbody>
            {summaries.map((s) => (
              <tr
                key={s.agentName}
                className="border-b border-[var(--glass-border)]/50"
              >
                <td className="py-2 text-foreground">{s.agentName}</td>
                <td className="py-2">
                  <Badge variant="outline" className="text-[10px] py-0">
                    {s.model}
                  </Badge>
                </td>
                <td className="py-2 text-right font-mono text-muted-foreground">
                  {formatTokens(s.totalTokens)}
                </td>
                <td className="py-2 text-right font-mono text-[var(--accent-green)]">
                  ${s.totalCost.toFixed(2)}
                </td>
                <td className="py-2 text-right font-mono text-muted-foreground">
                  {s.sessionCount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassPanel>
  );
}
