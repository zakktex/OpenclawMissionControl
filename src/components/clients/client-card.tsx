"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { Badge } from "@/components/ui/badge";
import type { ClientProfile } from "@/types/clients";
import { cn } from "@/lib/utils";

const statusMap = {
  active: "online",
  prospect: "connecting",
  inactive: "warning",
  churned: "offline",
} as const;

interface ClientCardProps {
  client: ClientProfile;
  isSelected: boolean;
  onClick: () => void;
}

export function ClientCard({ client, isSelected, onClick }: ClientCardProps) {
  const primary = client.contacts.find((c) => c.primary);

  return (
    <GlassCard
      hover
      className={cn(
        "cursor-pointer",
        isSelected &&
          "border-[var(--accent-cyan)]/40 bg-[var(--glass-bg-hover)]",
      )}
      onClick={onClick}
    >
      <div className="flex items-center gap-2 mb-1">
        <StatusIndicator status={statusMap[client.status]} size="sm" />
        <h4 className="text-sm font-medium text-foreground truncate">
          {client.companyName}
        </h4>
      </div>
      {primary && (
        <p className="text-[11px] text-muted-foreground truncate mb-1.5">
          {primary.name} — {primary.role}
        </p>
      )}
      <div className="flex flex-wrap gap-1">
        {client.tags.slice(0, 3).map((tag) => (
          <Badge key={tag} variant="outline" className="text-[10px] py-0">
            {tag}
          </Badge>
        ))}
      </div>
    </GlassCard>
  );
}
