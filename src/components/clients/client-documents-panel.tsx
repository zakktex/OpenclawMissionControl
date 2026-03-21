"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { useClientsStore } from "@/stores/clients-store";
import { cn } from "@/lib/utils";
import { FileText, File, FileCode, Folder } from "lucide-react";

const typeIcons = {
  pdf: <FileText className="h-3.5 w-3.5 text-red-400" />,
  doc: <File className="h-3.5 w-3.5 text-blue-400" />,
  md: <FileCode className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />,
  other: <Folder className="h-3.5 w-3.5 text-slate-400" />,
};

const statusColors = {
  pending: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  digested: "bg-green-500/20 text-green-400 border-green-500/30",
  failed: "bg-red-500/20 text-red-400 border-red-500/30",
};

interface ClientDocumentsPanelProps {
  clientId: string;
}

export function ClientDocumentsPanel({ clientId }: ClientDocumentsPanelProps) {
  const getClientDocuments = useClientsStore((s) => s.getClientDocuments);
  const docs = getClientDocuments(clientId);

  if (docs.length === 0) return null;

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-3">
        <Folder className="h-4 w-4 text-[var(--accent-cyan)]" />
        <h3 className="text-sm font-semibold text-foreground">Documents</h3>
        <Badge variant="secondary" className="text-[10px]">
          {docs.length}
        </Badge>
      </div>

      <div className="space-y-1.5">
        {docs.map((doc) => (
          <div
            key={doc.id}
            className="flex items-center gap-3 py-1.5 px-2 rounded-lg hover:bg-[var(--glass-bg-hover)] transition-colors"
          >
            {typeIcons[doc.type]}
            <span className="text-xs text-foreground flex-1 truncate">
              {doc.name}
            </span>
            <span className="text-[10px] text-muted-foreground">
              {doc.size}
            </span>
            <span
              className={cn(
                "inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
                statusColors[doc.status],
              )}
            >
              {doc.status}
            </span>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
