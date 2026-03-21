"use client";

import { useState } from "react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useClientsStore } from "@/stores/clients-store";
import { ClientCard } from "./client-card";
import { Users, Search } from "lucide-react";

export function ClientListPanel() {
  const clients = useClientsStore((s) => s.clients);
  const selectedClientId = useClientsStore((s) => s.selectedClientId);
  const selectClient = useClientsStore((s) => s.selectClient);
  const [search, setSearch] = useState("");

  const filtered = clients.filter(
    (c) =>
      c.companyName.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase())),
  );

  return (
    <GlassPanel className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <Users className="h-4 w-4 text-[var(--accent-cyan)]" />
        <h3 className="text-sm font-semibold text-foreground">Clients</h3>
        <Badge variant="secondary" className="text-[10px]">
          {clients.length}
        </Badge>
      </div>

      <div className="relative mb-3">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
        <Input
          placeholder="Search clients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-8 h-8"
        />
      </div>

      <ScrollArea className="flex-1 -mx-2 px-2">
        <div className="space-y-2">
          {filtered.map((client) => (
            <ClientCard
              key={client.id}
              client={client}
              isSelected={selectedClientId === client.id}
              onClick={() => selectClient(client.id)}
            />
          ))}
          {filtered.length === 0 && (
            <p className="text-xs text-muted-foreground/50 text-center py-8">
              No clients found
            </p>
          )}
        </div>
      </ScrollArea>
    </GlassPanel>
  );
}
