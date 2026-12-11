export const CGU_VERSION = "2026-12-11-v1";
export function canAcceptTerms(accepted: boolean, version: string): boolean {
  return accepted === true && version === CGU_VERSION;
}
