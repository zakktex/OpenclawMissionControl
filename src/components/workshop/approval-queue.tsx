"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { useWorkshopStore } from "@/stores/workshop-store";
import { ApprovalCard } from "./approval-card";
import { ShieldAlert } from "lucide-react";

export function ApprovalQueue() {
  const approvals = useWorkshopStore((s) => s.approvals);
  const approveItem = useWorkshopStore((s) => s.approveItem);
  const rejectItem = useWorkshopStore((s) => s.rejectItem);

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-4">
        <ShieldAlert className="h-4 w-4 text-[var(--accent-amber)]" />
        <h3 className="text-sm font-semibold text-foreground">
          Approval Queue
        </h3>
        {approvals.length > 0 && (
          <Badge variant="secondary" className="text-[10px]">
            {approvals.length}
          </Badge>
        )}
      </div>

      {approvals.length === 0 ? (
        <p className="text-xs text-muted-foreground/50 text-center py-4">
          No pending approvals
        </p>
      ) : (
        <div className="space-y-2">
          {approvals.map((item) => (
            <ApprovalCard
              key={item.id}
              item={item}
              onApprove={() => approveItem(item.id)}
              onReject={() => rejectItem(item.id)}
            />
          ))}
        </div>
      )}
    </GlassPanel>
  );
}
