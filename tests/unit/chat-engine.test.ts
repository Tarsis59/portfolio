import { describe, expect, it } from "vitest";
import { advance, getScripts, isDone, startScript } from "@/lib/chat/engine";

describe("chat engine", () => {
  it("starts a script with nothing shown", () => {
    expect(startScript("agendar")).toEqual({ scriptId: "agendar", shown: 0, typing: false });
  });

  it("advances one turn at a time and stops at the end", () => {
    const script = getScripts("pt").find((s) => s.id === "agendar")!;
    let state = startScript("agendar");
    for (let i = 0; i < script.turns.length + 3; i++) state = advance(state, script);
    expect(state.shown).toBe(script.turns.length);
    expect(isDone(state, script)).toBe(true);
  });

  it("marks typing before an agent turn", () => {
    const script = getScripts("pt").find((s) => s.id === "agendar")!;
    const state = advance(startScript("agendar"), script);
    expect(script.turns[1].from).toBe("agent");
    expect(state.typing).toBe(true);
  });

  it("every script starts with the customer and shows the agent's reasoning", () => {
    for (const locale of ["pt", "en"] as const) {
      const scripts = getScripts(locale);
      expect(scripts.map((s) => s.id)).toEqual(["agendar", "preco", "humano"]);
      for (const s of scripts) {
        expect(s.turns[0].from).toBe("user");
        expect(s.turns.some((t) => t.from === "agent" && t.inside)).toBe(true);
      }
    }
  });

  it("the handoff script ends with a human taking over", () => {
    const last = (locale: "pt" | "en") =>
      getScripts(locale)
        .find((s) => s.id === "humano")!
        .turns.filter((t) => t.from === "agent")
        .at(-1)!.text;
    expect(last("pt")).toMatch(/atendente/i);
    expect(last("en")).toMatch(/human/i);
  });
});
