import { describe, expect, it, vi } from "vitest";
import { openExternal } from "@/lib/open-external";
import { canRunScene, resetSceneCheck } from "@/components/three/scene-support";

describe("openExternal", () => {
  it("opens a new tab and cuts the opener when allowed", () => {
    const tab = { opener: {} as unknown };
    const win = { open: vi.fn(() => tab), location: { href: "" } };
    openExternal("https://wa.me/5573998489747?text=oi", win as never);
    expect(win.open).toHaveBeenCalledWith("https://wa.me/5573998489747?text=oi", "_blank");
    expect(tab.opener).toBeNull();
    expect(win.location.href).toBe("");
  });

  it("falls back to navigating the page when a popup blocker returns null", () => {
    const win = { open: vi.fn(() => null), location: { href: "" } };
    openExternal("https://wa.me/5573998489747?text=oi", win as never);
    expect(win.location.href).toBe("https://wa.me/5573998489747?text=oi");
  });
});

describe("canRunScene", () => {
  it("creates a WebGL test context only once across many renders", () => {
    resetSceneCheck();
    const spy = vi.spyOn(document, "createElement");
    for (let i = 0; i < 5; i++) canRunScene();
    expect(spy.mock.calls.filter(([tag]) => tag === "canvas").length).toBeLessThanOrEqual(1);
    spy.mockRestore();
  });
});
