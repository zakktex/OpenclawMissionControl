"use client";

import { useState } from "react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { useClientsStore } from "@/stores/clients-store";
import { ClientListPanel } from "@/components/clients/client-list-panel";
import { ClientProfileHeader } from "@/components/clients/client-profile-header";
import { ClientContactList } from "@/components/clients/client-contact-list";
import { ClientTimeline } from "@/components/clients/client-timeline";
import { ClientDocumentsPanel } from "@/components/clients/client-documents-panel";
import { ClientNoteDialog } from "@/components/clients/client-note-dialog";

export default function ClientsPage() {
  const clients = useClientsStore((s) => s.clients);
  const selectedClientId = useClientsStore((s) => s.selectedClientId);
  const [noteOpen, setNoteOpen] = useState(false);

  const selectedClient = clients.find((c) => c.id === selectedClientId);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[320px_1fr] gap-6 h-[calc(100vh-8rem)]">
      <ClientListPanel />

      {selectedClient ? (
        <div className="space-y-6 overflow-auto">
          <ClientProfileHeader
            client={selectedClient}
            onAddNote={() => setNoteOpen(true)}
          />
          <ClientContactList contacts={selectedClient.contacts} />
          <ClientTimeline clientId={selectedClient.id} />
          <ClientDocumentsPanel clientId={selectedClient.id} />

          <ClientNoteDialog
            clientId={selectedClient.id}
            open={noteOpen}
            onOpenChange={setNoteOpen}
          />
        </div>
      ) : (
        <GlassPanel className="flex items-center justify-center h-full">
          <p className="text-sm text-muted-foreground/50">
            Select a client to view details
          </p>
        </GlassPanel>
      )}
    </div>
  );
}
