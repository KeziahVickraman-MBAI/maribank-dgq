import { AppArchitecture, AppCosts, AppLineage, AppLineageA2, AppLineageA3, AppRefData, AppRegister, AppRemediationAmber, AppRules, AppScoring, AppShopee } from "./Appendix";
import { DataSources, WhichData } from "./Foundation";
import { HowDataFlows } from "./Flow";
import { Documentation, GapsDetail, Inventory, RefData, Requirements } from "./Report";
import { Controls, DqMethod } from "./ReportDQ";
import { HowWeTest, WhatTestShowed } from "./Quality";
import { Answer, Classify, Culture, GlossaryDict, HaveGap, Policies, Remediate } from "./Story";
import { GovOwners, GovRoles } from "./Governance";
import { Rollout } from "./Closing";
import { Pitfalls } from "./Pitfalls";
import { AppRemediationWK, AppRootCausesWK } from "./AppendixWK";
import { DanielSlide } from "@/components/slides/DanielSlide";
import { S07, S08, S09 } from "./V1";
import { S10, S11 } from "./V2";
import { S12, S13 } from "./V3";
import { S14, S15, S16 } from "./V4";
import { S17, S18, S19, S20 } from "./V5";
import type { NewProps } from "./ui";
import type { ReactElement } from "react";

/** NEW slide id (data/slideOrder.ts) -> its component. new-04 (overview copy) and new-12..14 (component copies) are drawn by DeckApp. */
export const NEW_COMPONENTS: Record<string, (p: NewProps) => ReactElement> = {
  "new-reqdom": S08,
  "new-docs": S11,
  "new-test": S13,
  "new-owners-lines": S18,
  "new-policies": Policies,
  "new-app-inventory": Inventory,
  "new-app-req": Requirements,
  "new-app-method": DqMethod,
  "new-app-controls": Controls,
  "new-app-pitfalls": Pitfalls,
  "new-08b": DataSources,
  "new-approach": S07,
  "new-req": Requirements,
  "new-inventory": Inventory,
  "new-gaps": S09,
  "new-cde": S10,
  "new-app-docs": Documentation,
  "new-app-gaps": GapsDetail,
  "new-app-crd": RefData,
  "new-arch": S12,
  "new-dqmethod": DqMethod,
  "new-controls": Controls,
  "new-results": S14,
  "new-pitfalls": Pitfalls,
  "new-rootcause": S15,
  "new-fix": S16,
  "new-app-rootcauses": AppRootCausesWK,
  "new-daniel": DanielSlide,
  "new-have-gap": HaveGap,
  "new-rollout": Rollout,
  "new-conclusion": S20,
  "new-policy-culture": S19,
  "new-glossary": GlossaryDict,
  "new-app-policies": Policies,
  "new-culture": Culture,
  "new-gov-lead": S17,
  "new-gov-owners": GovOwners,
  "new-gov-roles": GovRoles,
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
  "new-app-remediation": AppRemediationWK,
  "new-app-remediation-amber": AppRemediationAmber,
  "new-app-refdata": AppRefData,
  "new-app-shopee": AppShopee,
};
