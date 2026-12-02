"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale, SiteContent } from "@/content";
import { advance, getScripts, isDone, startScript, type ChatState, type ScriptId } from "@/lib/chat/engine";
import { useMotionPrefs } from "@/components/providers/MotionProvider";

type Props = { locale: Locale; ui: SiteContent["ui"] };

export function AgentDemo({ locale, ui }: Props) {
  const scripts = useMemo(() => getScripts(locale), [locale]);
  const { reduced } = useMotionPrefs();
  const [state, setState] = useState<ChatState>({ scriptId: null, shown: 0, typing: false });
  const script = scripts.find((s) => s.id === state.scriptId) ?? null;
  const logRef = useRef<HTMLOListElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Start the first conversation on its own when the section comes into view.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setState((s) => (s.scriptId ? s : startScript(scripts[0].id)));
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [scripts]);

  useEffect(() => {
    if (!script || isDone(state, script)) return;
    const next = script.turns[state.shown];
    const delay = reduced ? 0 : state.shown === 0 ? 150 : next.from === "agent" ? 900 : 650;
    const id = window.setTimeout(() => setState((s) => advance(s, script)), delay);
    return () => window.clearTimeout(id);
  }, [state, script, reduced]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [state.shown, state.typing]);

  const play = (id: ScriptId) => setState(startScript(id));
  const visible = script ? script.turns.slice(0, state.shown) : [];
  const lastInside = [...visible].reverse().find((t) => t.inside)?.inside;

  return (
    <section ref={sectionRef} id="agente" aria-labelledby="agente-titulo" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="agente-titulo" className="max-w-3xl font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
          {ui.agentTitle}
        </h2>
        <p className="mt-4 text-sm text-muted">{ui.agentDisclaimer}</p>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label={ui.agentPick}>
          {scripts.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => play(s.id)}
              aria-pressed={state.scriptId === s.id}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                state.scriptId === s.id ? "border-lime bg-lime/10 text-text" : "border-border text-muted hover:border-accent-2 hover:text-text"
              }`}
            >
              {s.title}
            </button>
          ))}
          {script ? (
            <button type="button" onClick={() => play(script.id)} className="min-h-11 rounded-full px-4 py-2 text-sm text-muted underline underline-offset-4 hover:text-text">
              {ui.agentRestart}
            </button>
          ) : null}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="overflow-hidden rounded-2xl border border-border bg-bg-2">
            <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
              <span aria-hidden className="grid size-9 place-items-center rounded-full bg-accent-2/20 font-display text-sm font-semibold text-accent-2">
                IA
              </span>
              <div>
                <p className="text-sm font-semibold">{locale === "pt" ? "Clínica Exemplo · agente" : "Example Clinic · agent"}</p>
                <p className="text-xs text-muted">{state.typing ? (locale === "pt" ? "digitando…" : "typing…") : "online"}</p>
              </div>
            </div>
            <ol ref={logRef} aria-live="polite" className="flex h-80 flex-col gap-3 overflow-y-auto px-5 py-5 sm:h-96">
              {visible.length === 0 ? (
                <li className="m-auto text-center text-sm text-muted">{ui.agentPick}</li>
              ) : null}
              {visible.map((t, i) => (
                <li
                  key={`${state.scriptId}-${i}`}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.95rem] leading-snug ${
                    t.from === "user" ? "self-end rounded-br-md bg-accent text-white" : "self-start rounded-bl-md bg-surface-strong"
                  }`}
                >
                  {t.text}
                </li>
              ))}
              {state.typing && script && !isDone(state, script) ? (
                <li aria-hidden className="self-start rounded-2xl rounded-bl-md bg-surface-strong px-4 py-3">
                  <span className="flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="size-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d * 120}ms` }} />
                    ))}
                  </span>
                </li>
              ) : null}
            </ol>
          </div>

          <aside aria-labelledby="agente-dentro" className="rounded-2xl border border-border p-5 sm:p-6">
            <h3 id="agente-dentro" className="font-display text-lg font-semibold">
              {ui.agentInside}
            </h3>
            {lastInside ? (
              <div className="relative mt-5">
                <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-border">
                  <span key={lastInside.tool + lastInside.decision} className="wire-grow absolute inset-0 block bg-accent-2" />
                </span>
                <dl className="space-y-5 pl-8 text-sm">
                  {[
                    { term: locale === "pt" ? "Ferramenta chamada" : "Tool called", value: lastInside.tool, mono: true },
                    { term: locale === "pt" ? "Dado consultado" : "Data used", value: lastInside.data, mono: false },
                    { term: locale === "pt" ? "Regra aplicada" : "Rule applied", value: lastInside.decision, mono: false },
                  ].map((row) => (
                    <div key={row.term} className="relative">
                      <span
                        aria-hidden
                        className="absolute -left-8 top-1 block size-[11px] rounded-full border-2 border-lime bg-lime shadow-[0_0_12px_var(--lime)]"
                      />
                      <dt className="text-muted">{row.term}</dt>
                      <dd className={row.mono ? "mt-1 break-words font-mono text-[0.85rem] text-lime" : "mt-1"}>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : (
              <p className="mt-5 text-sm text-muted">
                {locale === "pt"
                  ? "Aqui aparece o que o agente consulta e decide a cada resposta."
                  : "This panel shows what the agent looks up and decides on each reply."}
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
