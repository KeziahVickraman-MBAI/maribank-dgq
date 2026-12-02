/**
 * The bank-view exports (2560 x 1440): [url, file, ms to wait, action].
 * The cards play in over about 2.5 s, so wait 3.5 s. "approve" clicks Approve on the first insight (Priya's card).
 */
export const BANK_SHOTS = [
  ["/targeting?present=1&view=bank&from=priya", "3-targeting-bank-insights.png", 3500],
  ["/targeting?present=1&view=bank&from=priya", "3-targeting-bank-approved.png", 3500, "approve"],
];
