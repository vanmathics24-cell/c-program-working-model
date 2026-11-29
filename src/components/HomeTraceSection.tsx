"use client";

import React, { useState } from "react";
import { HOME_TRACE_CODE, HOME_TRACE_STEPS } from "@/data/assessment";
import { CCodeBlock } from "./CCodeBlock";

export function HomeTraceSection() {
  const [stepIndex, setStepIndex] = useState(0);

  const activeStep = HOME_TRACE_STEPS[stepIndex];

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-700">
            Step-by-Step Execution
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#181c25] sm:text-3xl">
            Watch C Talk to Stack Memory
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#5a6270]">
          Click any execution step to spotlight the active C lines, watch RAM
          variables mutate, and inspect console output.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Clickable Steps */}
        <div className="space-y-2.5 lg:col-span-5">
          {HOME_TRACE_STEPS.map((step, idx) => {
            const isActive = idx === stepIndex;
            return (
              <button
                key={step.stepNumber}
                type="button"
                onClick={() => setStepIndex(idx)}
                className={`w-full rounded-2xl border p-4 text-left transition-all ${
                  isActive
                    ? "border-teal-600 bg-white shadow-sm ring-1 ring-teal-600/20"
                    : "border-[#e6e4dd] bg-white/80 hover:border-[#d6d3c9] hover:bg-white"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                      isActive
                        ? "bg-teal-700 text-white"
                        : "bg-[#f1f0eb] text-[#5a6270]"
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#181c25]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5a6270]">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Code Block + Compact Live Memory Watch */}
        <div className="flex flex-col gap-3.5 lg:col-span-7">
          <CCodeBlock
            title="main.c — Pointer & Condition Trace"
            lines={HOME_TRACE_CODE}
            highlightLines={activeStep.highlightLines}
            output={activeStep.output}
            footerSlot={
              <div className="flex items-center justify-between border-t border-[#2a3142] bg-[#10141f] px-4 py-2 font-mono text-[11px] text-slate-500">
                <span>C99 · gcc · stack</span>
                {/* ONLY ONE simple hidden 'D' in the entire application */}
                <span
                  title="D"
                  className="select-none text-slate-600/55 transition-colors hover:text-amber-300/80"
                >
                  D
                </span>
              </div>
            }
          />

          {/* Compact Live RAM Watch */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6e4dd] bg-white px-4 py-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5a6270]">
              Memory Watch · Step {activeStep.stepNumber}
            </span>
            <div className="flex flex-wrap gap-2">
              {activeStep.variables.map((v) => (
                <div
                  key={v.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#e6e4dd] bg-[#f8f7f4] px-3 py-1 font-mono text-xs"
                >
                  <span className="text-[#5a6270]">{v.name}</span>
                  <span className="font-bold text-teal-800">{v.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
