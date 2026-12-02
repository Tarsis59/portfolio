// Whether this device should run the live 3D scene. Computed once per page load:
// probing WebGL creates a context, and browsers cap live contexts.
let cached: boolean | null = null;

export function canRunScene(): boolean {
  if (cached !== null) return cached;
  try {
    if (!window.matchMedia("(min-width: 768px) and (pointer: fine)").matches) return (cached = false);
    if ((navigator.hardwareConcurrency ?? 8) < 4) return (cached = false);
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return (cached = Boolean(gl));
  } catch {
    return (cached = false);
  }
}

export function resetSceneCheck() {
  cached = null;
}
