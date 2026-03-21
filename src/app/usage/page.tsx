"use client";

import { UsageSummaryBar } from "@/components/usage/usage-summary-bar";
import { UsagePeriodSelector } from "@/components/usage/usage-period-selector";
import { TokenUsageChart } from "@/components/usage/token-usage-chart";
import { CostByModelChart } from "@/components/usage/cost-by-model-chart";
import { AgentUsageTable } from "@/components/usage/agent-usage-table";
import { ModelRoutingPanel } from "@/components/usage/model-routing-panel";
import { CostAlertsPanel } from "@/components/usage/cost-alerts-panel";

export default function UsagePage() {
  return (
    <>
      <UsageSummaryBar />

      <div className="flex items-center justify-end">
        <UsagePeriodSelector />
      </div>

      <TokenUsageChart />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CostByModelChart />
        <AgentUsageTable />
      </div>

      <ModelRoutingPanel />
      <CostAlertsPanel />
    </>
  );
}
