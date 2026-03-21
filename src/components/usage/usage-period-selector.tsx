"use client";

import { Button } from "@/components/ui/button";
import { useUsageStore } from "@/stores/usage-store";

const periods = [
  { value: "7d" as const, label: "7 days" },
  { value: "14d" as const, label: "14 days" },
  { value: "30d" as const, label: "30 days" },
];

export function UsagePeriodSelector() {
  const selectedPeriod = useUsageStore((s) => s.selectedPeriod);
  const setPeriod = useUsageStore((s) => s.setPeriod);

  return (
    <div className="flex items-center gap-1">
      {periods.map((p) => (
        <Button
          key={p.value}
          size="xs"
          variant={selectedPeriod === p.value ? "default" : "outline"}
          onClick={() => setPeriod(p.value)}
        >
          {p.label}
        </Button>
      ))}
    </div>
  );
}
