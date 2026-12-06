import { AppArchitecture, AppCosts, AppLineage, AppLineageA2, AppLineageA3, AppRefData, AppRegister, AppRemediation, AppRemediationAmber, AppRules, AppScoring, AppShopee } from "./Appendix";
import { DataSources, WhichData } from "./Foundation";
import { HowDataFlows } from "./Flow";
import { Architecture, Cdes, Documentation, Gaps, GapsDetail, Inventory, RefData, Requirements } from "./Report";
import { Controls, DqMethod } from "./ReportDQ";
import { HowWeTest, WhatTestShowed } from "./Quality";
import { Answer, Classify, Culture, GlossaryDict, HaveGap, Policies, Remediate } from "./Story";
import { GovLead, GovOwners, GovRoles } from "./Governance";
import { Rollout } from "./Closing";
import { AppRootCauses, FixPrevent, Pitfalls, RootCauses } from "./Pitfalls";
import { OwnersLines, ReqDomains } from "./Flow2";
import { DanielSlide } from "@/components/slides/DanielSlide";
import { DqDashboard, DqLifecycle, MethodSteps, PolicyCulture, ValueBack } from "./Methodology";
import type { NewProps } from "./ui";
import type { ReactElement } from "react";

/** NEW slide id (data/slideOrder.ts) -> its component. new-04 (overview copy) and new-12..14 (component copies) are drawn by DeckApp. */
export const NEW_COMPONENTS: Record<string, (p: NewProps) => ReactElement> = {
  "new-reqdom": ReqDomains,
  "new-docs": Documentation,
  "new-test": DqLifecycle,
  "new-owners-lines": OwnersLines,
  "new-policies": Policies,
  "new-app-inventory": Inventory,
  "new-app-req": Requirements,
  "new-app-method": DqMethod,
  "new-app-controls": Controls,
  "new-app-pitfalls": Pitfalls,
  "new-08b": DataSources,
  "new-approach": MethodSteps,
  "new-req": Requirements,
  "new-inventory": Inventory,
  "new-gaps": Gaps,
  "new-cde": Cdes,
  "new-app-docs": Documentation,
  "new-app-gaps": GapsDetail,
  "new-app-crd": RefData,
  "new-arch": Architecture,
  "new-dqmethod": DqMethod,
  "new-controls": Controls,
  "new-results": DqDashboard,
  "new-pitfalls": Pitfalls,
  "new-rootcause": RootCauses,
  "new-fix": FixPrevent,
  "new-app-rootcauses": AppRootCauses,
  "new-daniel": DanielSlide,
  "new-have-gap": HaveGap,
  "new-rollout": Rollout,
  "new-conclusion": ValueBack,
  "new-policy-culture": PolicyCulture,
  "new-glossary": GlossaryDict,
  "new-app-policies": Policies,
  "new-culture": Culture,
  "new-gov-lead": GovLead,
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
  "new-app-remediation": AppRemediation,
  "new-app-remediation-amber": AppRemediationAmber,
  "new-app-refdata": AppRefData,
  "new-app-shopee": AppShopee,
};
