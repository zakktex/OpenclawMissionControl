"use client";

import { GlowText } from "@/components/ui/glow-text";

export function TopBar() {
  return (
    <header className="flex items-center px-6 py-4 border-b border-[var(--glass-border)]">
      <GlowText
        color="cyan"
        as="h1"
        className="text-base font-semibold tracking-wide"
      >
        Mission Control
      </GlowText>
    </header>
  );
}
