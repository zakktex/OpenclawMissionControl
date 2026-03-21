"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { ApprovalItem } from "@/types/workshop";
import { Check, X } from "lucide-react";

const typeColors: Record<ApprovalItem["type"], string> = {
  email: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  action: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  deploy: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  other: "bg-slate-500/20 text-slate-400 border-slate-500/30",
};

interface ApprovalCardProps {
  item: ApprovalItem;
  onApprove: () => void;
  onReject: () => void;
}

export function ApprovalCard({ item, onApprove, onReject }: ApprovalCardProps) {
  return (
    <GlassCard className="border-[var(--accent-amber)]/20">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-foreground">
              {item.agentName}
            </span>
            <span
              className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-medium ${typeColors[item.type]}`}
            >
              {item.type}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{item.summary}</p>
          <span className="text-[10px] text-muted-foreground/60 mt-1 block">
            {new Date(item.createdAt).toLocaleTimeString()}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={onApprove}
            className="text-[var(--accent-green)] hover:bg-[var(--accent-green)]/10"
          >
            <Check className="h-4 w-4" />
          </Button>
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={onReject}
            className="text-[var(--accent-red)] hover:bg-[var(--accent-red)]/10"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
