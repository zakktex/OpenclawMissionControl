import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function GlassCard({
  className,
  hover = true,
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass rounded-lg p-4 transition-all duration-300",
        hover &&
          "hover:bg-[var(--glass-bg-hover)] hover:border-[var(--glass-border-bright)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
