"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { useUsageStore } from "@/stores/usage-store";
import { Route } from "lucide-react";

export function ModelRoutingPanel() {
  const routes = useUsageStore((s) => s.routes);

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-4">
        <Route className="h-4 w-4 text-[var(--accent-cyan)]" />
        <h3 className="text-sm font-semibold text-foreground">Model Routing</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {routes.map((route) => (
          <GlassCard key={route.agentName}>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-foreground">
                {route.agentName}
              </h4>
              <Badge variant="outline" className="text-[10px] py-0">
                {route.defaultModel}
              </Badge>
            </div>
            {route.fallbackModel && (
              <p className="text-[10px] text-muted-foreground mb-1">
                Fallback: {route.fallbackModel}
              </p>
            )}
            <p className="text-[10px] text-muted-foreground mb-1">
              Max: {(route.maxTokensPerSession / 1000).toFixed(0)}K
              tokens/session
            </p>
            <p className="text-[11px] text-muted-foreground/70 italic">
              {route.reason}
            </p>
          </GlassCard>
        ))}
      </div>
    </GlassPanel>
  );
}
