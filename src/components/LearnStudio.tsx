"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Lightbulb,
  Sparkles,
  AlertOctagon,
} from "lucide-react";
import { C_TOPICS, getTopicById } from "@/data/c-topics";
import { useProgress } from "@/lib/progress";
import { TopicSimulator } from "./TopicSimulators";
import { CCodeBlock } from "./CCodeBlock";
import { TopicQuiz } from "./TopicQuiz";

export function LearnStudio() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic");

  const activeTopic = getTopicById(topicParam);
  const activeIdx = C_TOPICS.findIndex((t) => t.id === activeTopic.id);

  const [traceState, setTraceState] = useState<{
    topicId: string;
    index: number;
  }>({
    topicId: activeTopic.id,
    index: 0,
  });
  const traceIdx =
    traceState.topicId === activeTopic.id ? traceState.index : 0;
  const setTraceIdx = (idx: number) =>
    setTraceState({ topicId: activeTopic.id, index: idx });
  const { state, hydrated } = useProgress();

  const selectTopic = (id: string) => {
    router.push(`/learn?topic=${id}`, { scroll: false });
  };

  const masteredCount = hydrated ? state.mastered.length : 0;
  const pct = Math.round((masteredCount / C_TOPICS.length) * 100);
  const isCurrentMastered = hydrated && state.mastered.includes(activeTopic.id);

  const activeTraceStep =
    activeTopic.traceSteps[traceIdx] ?? activeTopic.traceSteps[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Clean Unboxed Top Studio Header + Slim Mastery Meter */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#e6e4dd] pb-6 lg:flex-row lg:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-700">
            B.Tech 1st Year · C Studio
          </span>
          <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#181c25] sm:text-3xl">
            Visual Diagrams, Code Traces &amp; Quick Checks
          </h1>
        </div>

        <div className="min-w-[240px]">
          <div className="flex items-center justify-between font-mono text-xs font-semibold">
            <span className="text-[#5a6270]">Mastered</span>
            <span className="text-teal-700">
              {masteredCount}/{C_TOPICS.length} ({pct}%)
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e6e4dd]">
            <div
              className="h-full rounded-full bg-teal-700 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main 2-Column Studio Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Sticky Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#e6e4dd] bg-white p-3.5 shadow-xs">
              <p className="px-2 pb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#5a6270]">
                7 C Modules
              </p>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-1">
                {C_TOPICS.map((t) => {
                  const selected = t.id === activeTopic.id;
                  const done = hydrated && state.mastered.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => selectTopic(t.id)}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition ${
                        selected
                          ? "bg-[#1e2438] text-white"
                          : "text-[#181c25] hover:bg-[#f3f2ed]"
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span
                          className={`font-mono text-[11px] ${
                            selected ? "text-teal-300" : "text-teal-700"
                          }`}
                        >
                          {t.number}
                        </span>
                        <span className="truncate">{t.shortTitle}</span>
                      </span>
                      {done && (
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            selected ? "text-emerald-400" : "text-emerald-600"
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* B.Tech Exam Tip Callout */}
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-800">
                <Sparkles className="h-3.5 w-3.5" />
                <span>B.Tech Exam Tip</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#5a6270]">
                {activeTopic.examTip}
              </p>
            </div>
          </div>
        </aside>

        {/* Right Main Lesson Content */}
        <div className="space-y-6 lg:col-span-8 xl:col-span-9">
          {/* Lesson Hero Card */}
          <div className="rounded-2xl border border-[#e6e4dd] bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-[#1e2438] px-2.5 py-1 font-mono text-xs font-bold text-teal-300">
                  {activeTopic.number} / 07
                </span>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
                  {activeTopic.category}
                </span>
              </div>
              <span
                className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
                  isCurrentMastered
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                    : "bg-[#f8f7f4] text-[#5a6270] border border-[#e6e4dd]"
                }`}
              >
                {isCurrentMastered ? "✓ Mastered" : "In Progress"}
              </span>
            </div>

            <h2 className="mt-3 font-display text-2xl font-bold text-[#181c25] sm:text-3xl">
              {activeTopic.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#5a6270]">
              {activeTopic.tagline}
            </p>

            {/* Analogy + Syntax Rule 2-Col */}
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-teal-200/80 bg-teal-50/50 p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-teal-800">
                  Analogy — {activeTopic.analogyTitle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#181c25] sm:text-sm">
                  {activeTopic.analogy}
                </p>
              </div>

              <div className="rounded-xl border border-[#e6e4dd] bg-[#f8f7f4] p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#5a6270]">
                  {activeTopic.syntaxTitle}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5a6270]">
                  {activeTopic.syntaxSummary}
                </p>
                <pre className="mt-2.5 overflow-x-auto rounded-lg bg-[#141824] p-2.5 font-mono text-[11px] leading-relaxed text-teal-200">
                  {activeTopic.syntaxSnippet}
                </pre>
              </div>
            </div>
          </div>

          {/* 1. Interactive Visual Diagram Simulator */}
          <div className="rounded-2xl border border-[#e6e4dd] bg-white p-5 shadow-xs sm:p-6">
            <div className="mb-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-teal-700">
                Interactive Visual Diagram
              </span>
              <h3 className="font-display text-lg font-bold text-[#181c25]">
                Explore {activeTopic.shortTitle} Visually
              </h3>
            </div>
            <div className="rounded-xl border border-[#e6e4dd] bg-[#f8f7f4] p-4">
              <TopicSimulator topicId={activeTopic.id} />
            </div>
          </div>

          {/* 2. Step-by-Step C Code Trace */}
          <div className="rounded-2xl border border-[#e6e4dd] bg-white p-5 shadow-xs sm:p-6">
            <div className="mb-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-700">
                Step-by-Step C Code Trace
              </span>
              <h3 className="font-display text-lg font-bold text-[#181c25]">
                Line-by-Line Execution &amp; Variable Watch
              </h3>
            </div>

            <div className="grid gap-5 xl:grid-cols-12">
              <div className="space-y-2 xl:col-span-5">
                {activeTopic.traceSteps.map((st, idx) => {
                  const active = idx === traceIdx;
                  return (
                    <button
                      key={st.stepNumber}
                      type="button"
                      onClick={() => setTraceIdx(idx)}
                      className={`w-full rounded-xl border p-3.5 text-left transition ${
                        active
                          ? "border-teal-600 bg-teal-50/50 ring-1 ring-teal-600/20"
                          : "border-[#e6e4dd] bg-white hover:bg-[#f8f7f4]"
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                            active
                              ? "bg-teal-700 text-white"
                              : "bg-[#f1f0eb] text-[#5a6270]"
                          }`}
                        >
                          {st.stepNumber}
                        </span>
                        <div>
                          <p className="font-display text-xs font-bold text-[#181c25] sm:text-sm">
                            {st.title}
                          </p>
                          <p className="mt-1 text-xs text-[#5a6270]">
                            {st.detail}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}

                {/* Active Variables Snapshot */}
                <div className="rounded-xl border border-[#e6e4dd] bg-[#f8f7f4] p-3">
                  <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#5a6270]">
                    RAM Watch (Step {activeTraceStep.stepNumber})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeTraceStep.variables.map((v) => (
                      <div
                        key={v.name}
                        className="rounded-lg border border-[#e6e4dd] bg-white px-2.5 py-1.5 font-mono text-[11px]"
                      >
                        <span className="text-[#5a6270]">{v.name}: </span>
                        <span className="font-bold text-teal-800">{v.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="xl:col-span-7">
                <CCodeBlock
                  title={activeTopic.traceTitle}
                  lines={activeTopic.traceCode}
                  highlightLines={activeTraceStep.highlightLines}
                  output={activeTraceStep.output}
                />
              </div>
            </div>
          </div>

          {/* Key Takeaways: Remember vs Common Exam Trap */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#e6e4dd] border-t-2 border-t-teal-700 bg-white p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-teal-700">
                <Lightbulb className="h-4 w-4" />
                <span>What To Remember</span>
              </div>
              <h4 className="mt-2 font-display text-base font-bold text-[#181c25]">
                {activeTopic.rememberTitle}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5a6270] sm:text-sm">
                {activeTopic.rememberBody}
              </p>
            </div>

            <div className="rounded-2xl border border-[#e6e4dd] border-t-2 border-t-amber-600 bg-white p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-amber-700">
                <AlertOctagon className="h-4 w-4" />
                <span>Common Exam Trap</span>
              </div>
              <h4 className="mt-2 font-display text-base font-bold text-[#181c25]">
                {activeTopic.trapTitle}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5a6270] sm:text-sm">
                {activeTopic.trapBody}
              </p>
            </div>
          </div>

          {/* Complete Program & Output (Collapsible to keep lesson uncluttered) */}
          <details className="group rounded-2xl border border-[#e6e4dd] bg-white p-5 shadow-xs">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-base font-bold text-[#181c25]">
              <span>
                View Complete Runnable C Program ({activeTopic.fullProgramTitle})
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-teal-700">
                <span className="group-open:hidden">Expand</span>
                <span className="hidden group-open:inline">Hide</span>
                <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </span>
            </summary>
            <div className="mt-4">
              <CCodeBlock
                title={activeTopic.fullProgramTitle}
                lines={activeTopic.fullProgram.split("\n")}
                output={activeTopic.fullOutput}
                outputTitle="PROGRAM OUTPUT"
              />
            </div>
          </details>

          {/* 3. Topic Quick Check Assessment */}
          <TopicQuiz topic={activeTopic} />

          {/* Prev / Next Topic Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {activeIdx > 0 ? (
              <button
                type="button"
                onClick={() => selectTopic(C_TOPICS[activeIdx - 1].id)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#d6d3c9] bg-white px-4 py-2.5 text-sm font-semibold text-[#181c25] hover:bg-[#f1f0eb]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Previous: {C_TOPICS[activeIdx - 1].shortTitle}</span>
              </button>
            ) : (
              <div />
            )}

            {activeIdx < C_TOPICS.length - 1 ? (
              <button
                type="button"
                onClick={() => selectTopic(C_TOPICS[activeIdx + 1].id)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1e2438] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2a324d]"
              >
                <span>Next: {C_TOPICS[activeIdx + 1].shortTitle}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <Link
                href="/assessment"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-teal-800"
              >
                <span>Take Final Assessment</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
