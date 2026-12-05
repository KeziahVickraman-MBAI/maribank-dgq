import { AppArchitecture, AppCosts, AppLineage, AppLineageA2, AppLineageA3, AppRefData, AppRegister, AppRemediation, AppRemediationAmber, AppRules, AppScoring, AppShopee } from "./Appendix";
import { DataSources, WhichData } from "./Foundation";
import { HowDataFlows } from "./Flow";
import { Acquisition, Approach, Architecture, CdeOwners, Cdes, Documentation, Flow as EndToEnd, Gaps, Inventory, RefData, Requirements } from "./Report";
import { Controls, DqMethod, Results } from "./ReportDQ";
import { HowWeTest, WhatTestShowed } from "./Quality";
import { Answer, Classify, Culture, GlossaryDict, HaveGap, Policies, Remediate, Stakeholders } from "./Story";
import { DanielSlide } from "@/components/slides/DanielSlide";
import type { NewProps } from "./ui";
import type { ReactElement } from "react";

/** NEW slide id (data/slideOrder.ts) -> its component. new-04 (overview copy) and new-12..14 (component copies) are drawn by DeckApp. */
export const NEW_COMPONENTS: Record<string, (p: NewProps) => ReactElement> = {
  "new-08b": DataSources,
  "new-approach": Approach,
  "new-req": Requirements,
  "new-inventory": Inventory,
  "new-gaps": Gaps,
  "new-acq": Acquisition,
  "new-cde": Cdes,
  "new-cde-owners": CdeOwners,
  "new-docs": Documentation,
  "new-crd": RefData,
  "new-arch": Architecture,
  "new-flow": EndToEnd,
  "new-dqmethod": DqMethod,
  "new-controls": Controls,
  "new-results": Results,
  "new-daniel": DanielSlide,
  "new-have-gap": HaveGap,
  "new-answer": Answer,
  "new-glossary": GlossaryDict,
  "new-policies": Policies,
  "new-culture": Culture,
  "new-stakeholders": Stakeholders,
  "new-classify": Classify,
  "new-remediate": Remediate,
  "new-08": WhichData,
  "new-09": HowDataFlows,
  "new-10": HowWeTest,
  "new-11": WhatTestShowed,
  "new-app-register": AppRegister,
  "new-app-scoring": AppScoring,
  "new-app-lineage": AppLineage,
  "new-app-lineage-a2": AppLineageA2,
  "new-app-lineage-a3": AppLineageA3,
  "new-app-architecture": AppArchitecture,
  "new-app-rules": AppRules,
  "new-app-costs": AppCosts,
  "new-app-remediation": AppRemediation,
  "new-app-remediation-amber": AppRemediationAmber,
  "new-app-refdata": AppRefData,
  "new-app-shopee": AppShopee,
};
