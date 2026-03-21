"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { GlowText } from "@/components/ui/glow-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatusIndicator } from "@/components/ui/status-indicator";
import type { ClientProfile } from "@/types/clients";
import { Plus, MessageSquare, Globe } from "lucide-react";

const statusMap = {
  active: "online",
  prospect: "connecting",
  inactive: "warning",
  churned: "offline",
} as const;

interface ClientProfileHeaderProps {
  client: ClientProfile;
  onAddNote: () => void;
}

export function ClientProfileHeader({
  client,
  onAddNote,
}: ClientProfileHeaderProps) {
  return (
    <GlassPanel>
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <GlowText color="cyan" as="h2" className="text-lg font-semibold">
              {client.companyName}
            </GlowText>
            <StatusIndicator
              status={statusMap[client.status]}
              label={client.status}
              size="sm"
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
            <span>{client.industry}</span>
            {client.website && (
              <>
                <span className="text-[var(--glass-border)]">|</span>
                <a
                  href={client.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[var(--accent-cyan)] hover:underline"
                >
                  <Globe className="h-3 w-3" />
                  {client.website.replace("https://", "")}
                </a>
              </>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {client.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-[10px]">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <Button size="sm" variant="outline" onClick={onAddNote}>
            <MessageSquare className="h-3.5 w-3.5 mr-1" />
            Note
          </Button>
        </div>
      </div>

      {client.notes && (
        <p className="text-xs text-muted-foreground mt-3 border-t border-[var(--glass-border)] pt-3">
          {client.notes}
        </p>
      )}
    </GlassPanel>
  );
}
