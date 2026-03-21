import { cn } from "@/lib/utils";

interface GlowTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: "cyan" | "green" | "amber" | "red";
  as?: "span" | "h1" | "h2" | "h3" | "p";
}

const glowClasses: Record<string, string> = {
  cyan: "text-[var(--accent-cyan)] glow-cyan",
  green: "text-[var(--accent-green)] glow-green",
  amber: "text-[var(--accent-amber)] glow-amber",
  red: "text-[var(--accent-red)] glow-red",
};

export function GlowText({
  color = "cyan",
  as: Component = "span",
  className,
  children,
  ...props
}: GlowTextProps) {
  return (
    <Component className={cn(glowClasses[color], className)} {...props}>
      {children}
    </Component>
  );
}
