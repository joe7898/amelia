const RELOAD_KEY = "globle-did-reload";

export function globleGameUrl() {
  const base = (process.env.PUBLIC_URL || "").replace(/\/$/, "");
  return `${base}/game`;
}

export function reloadGlobleOnce() {
  try {
    if (sessionStorage.getItem(RELOAD_KEY) === "1") return false;
    sessionStorage.setItem(RELOAD_KEY, "1");
  } catch {
    return false;
  }
  window.location.reload();
  return true;
}

export function globleLooksReady() {
  const canvas = document.querySelector(
    ".globe canvas"
  ) as HTMLCanvasElement | null;
  return !!(canvas && canvas.width > 0 && canvas.height > 0);
}

export function clearGlobleReloadFlag() {
  try {
    sessionStorage.removeItem(RELOAD_KEY);
  } catch {
    // ignore
  }
}
