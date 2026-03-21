import { cn } from "@/lib/utils";

interface SystemLabelProps {
  label: string;
  value: string | React.ReactNode;
  className?: string;
}

export function SystemLabel({ label, value, className }: SystemLabelProps) {
  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <span className="text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span className="font-mono text-sm text-foreground">{value}</span>
    </div>
  );
}
