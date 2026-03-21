"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { useUsageStore } from "@/stores/usage-store";
import { cn } from "@/lib/utils";
import { AlertTriangle, AlertCircle, Info, Bell, Check } from "lucide-react";

const severityConfig = {
  info: {
    icon: <Info className="h-3.5 w-3.5" />,
    color: "text-[var(--accent-cyan)]",
  },
  warning: {
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
    color: "text-[var(--accent-amber)]",
  },
  critical: {
    icon: <AlertCircle className="h-3.5 w-3.5" />,
    color: "text-[var(--accent-red)]",
  },
};

export function CostAlertsPanel() {
  const alerts = useUsageStore((s) => s.alerts);
  const acknowledgeAlert = useUsageStore((s) => s.acknowledgeAlert);

  const active = alerts.filter((a) => !a.acknowledged);
  const acknowledged = alerts.filter((a) => a.acknowledged);

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-4">
        <Bell className="h-4 w-4 text-[var(--accent-amber)]" />
        <h3 className="text-sm font-semibold text-foreground">Cost Alerts</h3>
        {active.length > 0 && (
          <span className="inline-flex items-center justify-center h-4 w-4 rounded-full bg-[var(--accent-red)] text-[10px] text-white font-bold">
            {active.length}
          </span>
        )}
      </div>

      <div className="space-y-2">
        {active.map((alert) => {
          const config = severityConfig[alert.severity];
          return (
            <GlassCard key={alert.id} hover={false}>
              <div className="flex items-start gap-2">
                <span className={cn("mt-0.5 shrink-0", config.color)}>
                  {config.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground">{alert.message}</p>
                  <span className="text-[10px] text-muted-foreground/50">
                    {new Date(alert.triggeredAt).toLocaleString()}
                  </span>
                </div>
                <Button
                  size="icon-xs"
                  variant="ghost"
                  onClick={() => acknowledgeAlert(alert.id)}
                  className="shrink-0 text-muted-foreground hover:text-[var(--accent-green)]"
                >
                  <Check className="h-3.5 w-3.5" />
                </Button>
              </div>
            </GlassCard>
          );
        })}

        {acknowledged.map((alert) => {
          const config = severityConfig[alert.severity];
          return (
            <GlassCard key={alert.id} hover={false} className="opacity-40">
              <div className="flex items-start gap-2">
                <span className={cn("mt-0.5 shrink-0", config.color)}>
                  {config.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground line-through">
                    {alert.message}
                  </p>
                  <span className="text-[10px] text-muted-foreground/50">
                    {new Date(alert.triggeredAt).toLocaleString()}
                  </span>
                </div>
              </div>
            </GlassCard>
          );
        })}

        {alerts.length === 0 && (
          <p className="text-xs text-muted-foreground/50 text-center py-4">
            No alerts
          </p>
        )}
      </div>
    </GlassPanel>
  );
}
