"use client";

import { usePathname } from "next/navigation";
import { GlowText } from "@/components/ui/glow-text";

const pageTitles: Record<string, string> = {
  "/": "Mission Control",
  "/workshop": "Workshop",
  "/clients": "Clients",
  "/usage": "Usage",
};

export function TopBar() {
  const pathname = usePathname();
  const title = pageTitles[pathname] ?? "Mission Control";

  return (
    <header className="flex items-center px-6 py-4 border-b border-[var(--glass-border)]">
      <GlowText
        color="cyan"
        as="h1"
        className="text-base font-semibold tracking-wide"
      >
        {title}
      </GlowText>
    </header>
  );
}
