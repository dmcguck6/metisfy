export const STORAGE_KEYS = {
  assessment: "metisfy_assessment",
  strengthSpotter: "metisfy_strength_spotter",
  modules: "metisfy_modules",
} as const;

export function markModuleComplete(modId: string): void {
  if (typeof window === "undefined") return;
  try {
    const current: Record<string, boolean> = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.modules) ?? "{}"
    );
    localStorage.setItem(
      STORAGE_KEYS.modules,
      JSON.stringify({ ...current, [modId]: true })
    );
  } catch {
    // ignore storage errors
  }
}

export function saveAssessment(ratings: Record<string, number>): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      STORAGE_KEYS.assessment,
      JSON.stringify({ ratings, completedAt: new Date().toISOString() })
    );
    markModuleComplete("mod-3");
  } catch {}
}

export function saveStrengthSpotter(picked: string[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      STORAGE_KEYS.strengthSpotter,
      JSON.stringify({ picked, completedAt: new Date().toISOString() })
    );
    markModuleComplete("mod-6");
  } catch {}
}
