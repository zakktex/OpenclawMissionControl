"use client";

import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import type { ClientContact } from "@/types/clients";
import { UserCircle, Mail } from "lucide-react";

interface ClientContactListProps {
  contacts: ClientContact[];
}

export function ClientContactList({ contacts }: ClientContactListProps) {
  if (contacts.length === 0) return null;

  return (
    <GlassPanel>
      <div className="flex items-center gap-2 mb-3">
        <UserCircle className="h-4 w-4 text-[var(--accent-cyan)]" />
        <h3 className="text-sm font-semibold text-foreground">Contacts</h3>
      </div>

      <div className="space-y-2">
        {contacts.map((contact) => (
          <div
            key={contact.email}
            className="flex items-center justify-between py-1.5"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-foreground">{contact.name}</span>
                {contact.primary && (
                  <Badge variant="secondary" className="text-[10px] py-0">
                    primary
                  </Badge>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {contact.role}
              </span>
            </div>
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-1 text-xs text-[var(--accent-cyan)] hover:underline"
            >
              <Mail className="h-3 w-3" />
              {contact.email}
            </a>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}
