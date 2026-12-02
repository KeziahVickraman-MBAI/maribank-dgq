/**
 * Illustrative test population behind every NEW slide (the group's synthetic November 2026 run).
 * TODO: the teammate is updating these; replace when confirmed. Do not read population figures from the
 * existing appendix or financial-case slides, which use different assumptions.
 * Source: trimmed report s.04 (customers, transactions, prompts); activeCards is only in the v16 report (App. D, Step 5).
 */
export const POPULATION = {
  label: "synthetic test sample",
  customers: 200_000,
  /** TODO confirm: not restated in the trimmed report, taken from v16. */
  activeCards: 120_000,
  cardTransactions: 1_200_000,
  promptsDispatched: 1_500_000,
  /** Campaign ROI example (v16 Table D9): customers prompted and the random holdout. TODO confirm with teammate. */
  roiPrompted: 100_000,
  roiHoldout: 10_000,
} as const;

export const fmtInt = (n: number) => n.toLocaleString("en-US");
/** 1_200_000 -> "1.2 million" */
export const fmtMillions = (n: number) => `${(n / 1_000_000).toString()} million`;
