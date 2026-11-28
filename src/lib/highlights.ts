// Real, verifiable impact lines and headline numbers for the flagship projects.
// Sourced from each project's case-study metrics — nothing invented.

export const IMPACT: Record<string, string> = {
  "entity-resolution": "~200M candidate pairs cut to ~90k with blocking",
  "dataops-platform": "97.8% DAG success · 18 min average daily run",
  "nids-cic-ids2017": "0.998 accuracy · 0.937 F1-macro on 3M+ flows",
  "data-warehouse-etl": "27 Excel sheets → 45 modelled tables · 10 dashboards",
  chatsphere: "Context-aware chat embedded with a single script tag",
  homelab: "3 servers · 15+ self-hosted services, all monitored",
};

export type Highlight = {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
};

export const HIGHLIGHTS: Record<string, Highlight[]> = {
  "entity-resolution": [
    { value: 200, suffix: "M", label: "candidate pairs before blocking" },
    { value: 90, suffix: "k", label: "pairs compared after blocking" },
    { value: 8676, suffix: "", label: "records grouped in minutes" },
    { value: 130, suffix: "k", label: "cells gap-filled" },
  ],
  "dataops-platform": [
    { value: 97.8, suffix: "%", label: "DAG success rate", decimals: 1 },
    { value: 15, suffix: "", label: "domain DAGs" },
    { value: 25, suffix: "", label: "warehouse tables" },
    { value: 99.2, suffix: "%", label: "availability", decimals: 1 },
  ],
  "nids-cic-ids2017": [
    { value: 0.998, suffix: "", label: "XGBoost accuracy", decimals: 3 },
    { value: 0.937, suffix: "", label: "F1-macro", decimals: 3 },
    { value: 3, suffix: "M+", label: "flow records" },
    { value: 44, suffix: "", label: "features" },
  ],
  "data-warehouse-etl": [
    { value: 27, suffix: "", label: "Excel sheets ingested" },
    { value: 45, suffix: "", label: "tables after dbt" },
    { value: 21, suffix: "k", label: "rows processed" },
    { value: 50, suffix: "+", label: "DAX measures" },
  ],
  chatsphere: [
    { value: 1, suffix: "", label: "script tag to embed" },
    { value: 2, suffix: "", label: "LLM backends" },
    { value: 100, suffix: "%", label: "self-hostable" },
  ],
  homelab: [
    { value: 3, suffix: "", label: "physical servers" },
    { value: 15, suffix: "+", label: "self-hosted services" },
    { value: 24, suffix: "/7", label: "monitored uptime" },
  ],
};
