import { AppArchitecture, AppCosts, AppLineage, AppLineageA2, AppLineageA3, AppRefData, AppRegister, AppRemediation, AppRemediationAmber, AppRules, AppScoring, AppShopee } from "./Appendix";
import { DataSources, WhichData } from "./Foundation";
import { HowDataFlows } from "./Flow";
import { Approach, Architecture, Cdes, Documentation, Gaps, GapsDetail, Inventory, RefData, Requirements } from "./Report";
import { Controls, DqMethod, Results } from "./ReportDQ";
import { HowWeTest, WhatTestShowed } from "./Quality";
import { Answer, Classify, Culture, GlossaryDict, HaveGap, Policies, Remediate } from "./Story";
import { GovLead, GovOwners, GovRoles } from "./Governance";
import { Conclusion, Rollout } from "./Closing";
import { AppRootCauses, FixPrevent, Pitfalls, RootCauses } from "./Pitfalls";
import { CoverageMap, JourneyApproach, PitfallsRoot, Profiling, ReqDomains, RulesThresholds, Stakeholders, ThreeLines } from "./Course";
import { DanielSlide } from "@/components/slides/DanielSlide";
import type { NewProps } from "./ui";
import type { ReactElement } from "react";

/** NEW slide id (data/slideOrder.ts) -> its component. new-04 (overview copy) and new-12..14 (component copies) are drawn by DeckApp. */
export const NEW_COMPONENTS: Record<string, (p: NewProps) => ReactElement> = {
  "new-08b": DataSources,
  "new-approach": JourneyApproach,
  "new-reqdom": ReqDomains,
  "new-rules": RulesThresholds,
  "new-issues": PitfallsRoot,
  "new-map": CoverageMap,
  "new-owners-roles": Stakeholders,
  "new-lines": ThreeLines,
  "new-app-inventory": Inventory,
  "new-app-req": Requirements,
  "new-app-method": DqMethod,
  "new-app-controls": Controls,
  "new-app-pitfalls": Pitfalls,
  "new-app-walkback": RootCauses,
  "new-req": Requirements,
  "new-inventory": Inventory,
  "new-gaps": Gaps,
  "new-cde": Cdes,
  "new-app-docs": Documentation,
  "new-app-gaps": GapsDetail,
  "new-app-crd": RefData,
  "new-arch": Architecture,
  "new-dqmethod": Profiling,
  "new-controls": Controls,
  "new-results": Results,
  "new-pitfalls": Pitfalls,
  "new-rootcause": RootCauses,
  "new-fix": FixPrevent,
  "new-app-rootcauses": AppRootCauses,
  "new-daniel": DanielSlide,
  "new-have-gap": HaveGap,
  "new-rollout": Rollout,
  "new-conclusion": Conclusion,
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
