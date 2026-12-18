const visitKey = "portfolio_visit_recorded";
const refreshMs = 30_000;

function claimVisit() {
  try {
    if (sessionStorage.getItem(visitKey)) return false;
    sessionStorage.setItem(visitKey, "true");
  } catch {
    // With storage blocked, only the first request on this page may record a visit.
  }
  return true;
}

export function watchVisits(apiUrl, onTotal, { readOnly = false } = {}) {
  const base = apiUrl?.trim().replace(/\/+$/, "");
  if (!base) return;

  let canRecord = !readOnly;
  let pending = false;
  let timer;
  const controller = new AbortController();

  async function refresh() {
    if (pending || document.hidden || controller.signal.aborted) return;

    pending = true;
    const record = canRecord && claimVisit();
    canRecord = false;
    try {
      const response = await fetch(base + (record ? "/api/visit" : "/api/visits?days=1"), {
        method: record ? "POST" : "GET",
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(90_000)]),
      });
      if (!response.ok) throw new Error(`Visit counter returned ${response.status}`);

      const { totalVisits } = await response.json();
      if (!Number.isSafeInteger(totalVisits) || totalVisits < 0) {
        throw new Error("Invalid visit count");
      }
      if (!controller.signal.aborted) onTotal(totalVisits);
    } catch (error) {
      // Keep the last known total. Never retry an ambiguous write.
      if (!controller.signal.aborted) console.warn("Visit counter unavailable", error);
    } finally {
      pending = false;
      if (!document.hidden && !controller.signal.aborted) {
        timer = setTimeout(refresh, refreshMs);
      }
    }
  }

  function visibilityChanged() {
    clearTimeout(timer);
    if (!document.hidden) refresh();
  }

  // Let React's development-only setup/cleanup cycle finish before recording.
  timer = setTimeout(refresh, 0);
  document.addEventListener("visibilitychange", visibilityChanged);
  return () => {
    clearTimeout(timer);
    controller.abort();
    document.removeEventListener("visibilitychange", visibilityChanged);
  };
}
