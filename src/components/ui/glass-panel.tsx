import { cn } from "@/lib/utils";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "bright" | "large";
}

export function GlassPanel({
  className,
  variant = "default",
  children,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "rounded-xl p-6",
        variant === "default" && "glass",
        variant === "bright" && "glass-bright",
        variant === "large" && "glass-lg",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
