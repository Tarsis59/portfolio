import type { Locale } from "@/content/schema";
import { scripts } from "./scripts";

export type Turn = {
  from: "user" | "agent";
  text: string;
  inside?: { tool: string; data: string; decision: string };
};
export type ScriptId = "agendar" | "preco" | "humano";
export type ChatScript = { id: ScriptId; title: string; turns: Turn[] };
export type ChatState = { scriptId: ScriptId | null; shown: number; typing: boolean };

export const startScript = (id: ScriptId): ChatState => ({ scriptId: id, shown: 0, typing: false });

export function advance(state: ChatState, script: ChatScript): ChatState {
  const shown = Math.min(state.shown + 1, script.turns.length);
  const next = script.turns[shown];
  return { scriptId: state.scriptId, shown, typing: next?.from === "agent" };
}

export const isDone = (state: ChatState, script: ChatScript) => state.shown >= script.turns.length;

export const getScripts = (locale: Locale): ChatScript[] => scripts[locale];
