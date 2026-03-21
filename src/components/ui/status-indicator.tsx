import { cn } from "@/lib/utils";

type Status = "online" | "offline" | "warning" | "connecting";

interface StatusIndicatorProps {
  status: Status;
  size?: "sm" | "md";
  label?: string;
  className?: string;
}

const statusColors: Record<Status, { dot: string; glow: string }> = {
  online: {
    dot: "bg-[var(--accent-green)]",
    glow: "shadow-[0_0_8px_var(--accent-green-dim)]",
  },
  offline: {
    dot: "bg-[var(--accent-red)]",
    glow: "shadow-[0_0_8px_rgba(239,68,68,0.4)]",
  },
  warning: {
    dot: "bg-[var(--accent-amber)]",
    glow: "shadow-[0_0_8px_var(--accent-amber-dim)]",
  },
  connecting: {
    dot: "bg-[var(--accent-cyan)]",
    glow: "shadow-[0_0_8px_var(--accent-cyan-dim)]",
  },
};

export function StatusIndicator({
  status,
  size = "sm",
  label,
  className,
}: StatusIndicatorProps) {
  const colors = statusColors[status];
  const dotSize = size === "sm" ? "h-2 w-2" : "h-3 w-3";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span
        className={cn(
          "rounded-full",
          dotSize,
          colors.dot,
          colors.glow,
          status === "connecting" && "pulse-slow",
        )}
      />
      {label && (
        <span className="text-sm text-muted-foreground capitalize">
          {label ?? status}
        </span>
      )}
    </div>
  );
}
