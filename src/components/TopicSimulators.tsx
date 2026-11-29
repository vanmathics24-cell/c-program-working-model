"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  FileText,
  HardDrive,
  Layers,
  Play,
  RotateCcw,
  StepForward,
} from "lucide-react";
import { TopicId } from "@/data/c-topics";

/* -------------------------------------------------------------------------- */
/* 01. IF-ELSE SIMULATOR                                                      */
/* -------------------------------------------------------------------------- */
function IfElseSimulator() {
  const [marks, setMarks] = useState(82);
  const [assignmentBug, setAssignmentBug] = useState(false);

  const activeBranch = assignmentBug
    ? "bug"
    : marks >= 90
    ? "o"
    : marks >= 75
    ? "a"
    : marks >= 50
    ? "b"
    : "fail";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold text-[#5a6270]">
            Test marks:
          </span>
          {[94, 82, 61, 35].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setAssignmentBug(false);
                setMarks(val);
              }}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                !assignmentBug && marks === val
                  ? "bg-[#1e2438] text-white"
                  : "bg-white border border-[#e6e4dd] text-[#181c25] hover:bg-[#f1f0eb]"
              }`}
            >
              {val}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setAssignmentBug((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
            assignmentBug
              ? "border-rose-500 bg-rose-600 text-white"
              : "border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100"
          }`}
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          <span>{assignmentBug ? "Showing Bug: =" : "Test Bug: = vs =="}</span>
        </button>
      </div>

      <div className="flex items-center gap-4 rounded-xl border border-[#e6e4dd] bg-white px-4 py-3">
        <label
          htmlFor="marks-slider"
          className="font-mono text-xs font-semibold text-[#181c25]"
        >
          marks = {assignmentBug ? "50 (overwritten!)" : marks}
        </label>
        <input
          id="marks-slider"
          type="range"
          min={0}
          max={100}
          value={marks}
          onChange={(e) => {
            setAssignmentBug(false);
            setMarks(Number(e.target.value));
          }}
          className="flex-1 accent-teal-700"
        />
      </div>

      {assignmentBug ? (
        <div className="rounded-xl border-2 border-rose-400 bg-rose-50 p-4">
          <p className="font-mono text-xs font-bold text-rose-800">
            BUG: if (marks = 50) — Single = assigns 50 instead of comparing!
          </p>
          <p className="mt-1 text-xs text-rose-700">
            Even if the student scored {marks}, C overwrites <code>marks</code>{" "}
            with <code>50</code>. Because <code>50 != 0</code>, the condition is
            always TRUE and prints Pass wrongly!
          </p>
        </div>
      ) : (
        <div className="grid gap-2.5 sm:grid-cols-2">
          {[
            {
              key: "o",
              cond: "if (marks >= 90)",
              out: 'printf("Grade: O")',
              match: activeBranch === "o",
            },
            {
              key: "a",
              cond: "else if (marks >= 75)",
              out: 'printf("Grade: A+")',
              match: activeBranch === "a",
            },
            {
              key: "b",
              cond: "else if (marks >= 50)",
              out: 'printf("Grade: B")',
              match: activeBranch === "b",
            },
            {
              key: "fail",
              cond: "else",
              out: 'printf("Reappear")',
              match: activeBranch === "fail",
            },
          ].map((branch) => (
            <div
              key={branch.key}
              className={`rounded-xl border p-3.5 transition-all ${
                branch.match
                  ? "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500/20"
                  : "border-[#e6e4dd] bg-white/70 opacity-65"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono text-xs font-bold text-[#181c25]">
                  {branch.cond}
                </code>
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                    branch.match
                      ? "bg-emerald-600 text-white"
                      : "bg-[#eae8e1] text-[#5a6270]"
                  }`}
                >
                  {branch.match ? "ENTERED" : "SKIPPED"}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-xs text-teal-800">
                → {branch.out}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. LOOPS SIMULATOR                                                        */
/* -------------------------------------------------------------------------- */
function LoopsSimulator() {
  const [loopType, setLoopType] = useState<"for" | "while" | "do-while">("for");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const maxStep = loopType === "do-while" ? 2 : 4;

  useEffect(() => {
    if (!playing) return;
    if (step >= maxStep) {
      const stopTimer = setTimeout(() => setPlaying(false), 0);
      return () => clearTimeout(stopTimer);
    }
    const timer = setTimeout(
      () => setStep((s) => Math.min(s + 1, maxStep)),
      900
    );
    return () => clearTimeout(timer);
  }, [playing, step, maxStep]);

  const switchLoop = (type: "for" | "while" | "do-while") => {
    setPlaying(false);
    setLoopType(type);
    setStep(0);
  };

  let iVal = 1;
  let sumVal = 0;
  let condText = "1 <= 3 → TRUE";
  let done = false;
  let outputs: string[] = [];

  if (loopType === "do-while") {
    iVal = step === 0 ? 10 : 11;
    condText =
      step === 0
        ? "Runs body BEFORE check!"
        : "11 < 5 → FALSE (stops after 1 pass)";
    done = step >= 1;
    outputs = step >= 1 ? ["Ran once with x = 10!"] : [];
  } else {
    if (step === 0) {
      iVal = 1;
      sumVal = 0;
      condText = "1 <= 3 → TRUE";
    } else if (step === 1) {
      iVal = 2;
      sumVal = 1;
      condText = "2 <= 3 → TRUE";
      outputs = ["i=1, sum=1"];
    } else if (step === 2) {
      iVal = 3;
      sumVal = 3;
      condText = "3 <= 3 → TRUE";
      outputs = ["i=1, sum=1", "i=2, sum=3"];
    } else if (step === 3) {
      iVal = 4;
      sumVal = 6;
      condText = "4 <= 3 → FALSE (Exit!)";
      outputs = ["i=1, sum=1", "i=2, sum=3", "i=3, sum=6"];
    } else {
      iVal = 4;
      sumVal = 6;
      condText = "Loop finished";
      done = true;
      outputs = ["i=1, sum=1", "i=2, sum=3", "i=3, sum=6", "Final sum = 6"];
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(["for", "while", "do-while"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => switchLoop(t)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition ${
                loopType === t
                  ? "bg-[#1e2438] text-white"
                  : "border border-[#e6e4dd] bg-white text-[#181c25] hover:bg-[#f1f0eb]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep((s) => Math.min(s + 1, maxStep));
            }}
            disabled={step >= maxStep}
            className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-teal-800 disabled:opacity-40"
          >
            <StepForward className="h-3.5 w-3.5" />
            <span>Step</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (step >= maxStep) setStep(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-3 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-amber-700"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>{playing ? "Pause" : "Auto Play"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-[#e6e4dd] bg-white px-2.5 py-1.5 font-mono text-xs font-semibold text-[#181c25] hover:bg-[#f1f0eb]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Live Loop Counters */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[#e6e4dd] bg-white p-3.5">
          <p className="font-mono text-[10px] font-bold uppercase text-[#5a6270]">
            {loopType === "do-while" ? "Counter x" : "Counter i"}
          </p>
          <p className="mt-1 font-mono text-xl font-bold text-[#181c25]">
            {iVal}
          </p>
        </div>
        <div className="rounded-xl border border-[#e6e4dd] bg-white p-3.5">
          <p className="font-mono text-[10px] font-bold uppercase text-[#5a6270]">
            {loopType === "do-while" ? "Passes Run" : "Accumulator sum"}
          </p>
          <p className="mt-1 font-mono text-xl font-bold text-teal-700">
            {loopType === "do-while" ? (step >= 1 ? 1 : 0) : sumVal}
          </p>
        </div>
        <div
          className={`rounded-xl border p-3.5 ${
            done || condText.includes("FALSE")
              ? "border-amber-300 bg-amber-50"
              : "border-emerald-300 bg-emerald-50"
          }`}
        >
          <p className="font-mono text-[10px] font-bold uppercase text-[#5a6270]">
            Condition Gate
          </p>
          <p className="mt-1 font-mono text-xs font-bold text-[#181c25]">
            {condText}
          </p>
        </div>
      </div>

      {/* Iteration Log */}
      <div className="rounded-xl border border-[#2a3142] bg-[#141824] p-3.5 font-mono text-xs text-emerald-300">
        <span className="text-[10px] uppercase tracking-wider text-slate-400">
          Iteration Console:
        </span>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {outputs.length === 0 ? (
            <span className="text-slate-500">
              Click Step or Auto Play to execute loop iterations...
            </span>
          ) : (
            outputs.map((line, i) => (
              <span
                key={i}
                className="rounded-md border border-teal-500/30 bg-teal-500/10 px-2 py-0.5"
              >
                {line}
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. ARRAYS SIMULATOR                                                       */
/* -------------------------------------------------------------------------- */
const ARRAY_VALUES = [78, 85, 92, 64, 88];

function ArraysSimulator() {
  const [selectedIdx, setSelectedIdx] = useState(2);
  const [showBoundsTrap, setShowBoundsTrap] = useState(false);

  const addressHex = (idx: number) =>
    `0x100${(idx * 4).toString(16).toUpperCase()}`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs font-medium text-[#5a6270]">
          Click any contiguous RAM block to inspect{" "}
          <code className="font-bold text-teal-800">marks[i]</code> and{" "}
          <code className="font-bold text-teal-800">*(marks + i)</code>:
        </p>

        <button
          type="button"
          onClick={() => setShowBoundsTrap((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
            showBoundsTrap
              ? "border-rose-500 bg-rose-600 text-white"
              : "border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100"
          }`}
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          <span>
            {showBoundsTrap
              ? "Hide marks[5] Trap"
              : "Try marks[5] (Out of Bounds)"}
          </span>
        </button>
      </div>

      {/* Contiguous Memory Cells */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {ARRAY_VALUES.map((val, idx) => {
          const active = !showBoundsTrap && selectedIdx === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setShowBoundsTrap(false);
                setSelectedIdx(idx);
              }}
              className={`rounded-xl border p-3 text-center transition-all ${
                active
                  ? "border-teal-600 bg-teal-50 ring-2 ring-teal-600/20"
                  : "border-[#e6e4dd] bg-white hover:border-[#d6d3c9]"
              }`}
            >
              <div className="font-mono text-[10px] text-[#5a6270]">
                {addressHex(idx)}
              </div>
              <div className="mt-1 font-mono text-lg font-bold text-[#181c25]">
                {val}
              </div>
              <div className="mt-1 font-mono text-[11px] font-semibold text-teal-700">
                marks[{idx}]
              </div>
            </button>
          );
        })}

        {/* Out-of-Bounds Neighbour */}
        <div
          className={`rounded-xl border border-dashed p-3 text-center transition ${
            showBoundsTrap
              ? "border-rose-500 bg-rose-50 ring-2 ring-rose-400/40"
              : "border-[#d6d3c9] bg-[#f1f0eb]/80 opacity-65"
          }`}
        >
          <div className="font-mono text-[10px] text-rose-600">0x1014</div>
          <div className="mt-1 font-mono text-lg font-bold text-rose-700">
            ???
          </div>
          <div className="mt-1 font-mono text-[11px] font-semibold text-rose-600">
            marks[5]
          </div>
        </div>
      </div>

      {showBoundsTrap ? (
        <div className="rounded-xl border border-rose-300 bg-rose-50 p-3.5 text-xs text-rose-800">
          <strong>Undefined Behavior!</strong> Valid indices for{" "}
          <code>int marks[5]</code> are <code>0..4</code>. Reading{" "}
          <code>marks[5]</code> accesses unowned neighbor RAM at{" "}
          <code>0x1014</code>—C prints garbage or crashes!
        </div>
      ) : (
        <div className="grid gap-3 rounded-xl border border-[#e6e4dd] bg-white p-4 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase text-[#5a6270]">
              Selected Index
            </p>
            <p className="font-mono text-sm font-bold text-[#181c25]">
              marks[{selectedIdx}] = {ARRAY_VALUES[selectedIdx]}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase text-[#5a6270]">
              Address Formula
            </p>
            <p className="font-mono text-sm font-bold text-teal-700">
              0x1000 + ({selectedIdx} × 4) = {addressHex(selectedIdx)}
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase text-[#5a6270]">
              Pointer Equivalent
            </p>
            <p className="font-mono text-sm font-bold text-amber-700">
              *(marks + {selectedIdx}) == {ARRAY_VALUES[selectedIdx]}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. FUNCTIONS & CALL STACK SIMULATOR                                       */
/* -------------------------------------------------------------------------- */
function FunctionsSimulator() {
  const [mode, setMode] = useState<"value" | "reference">("reference");
  const [stage, setStage] = useState<"idle" | "pushed" | "returned">("idle");

  const mainX = mode === "reference" && stage !== "idle" ? 25 : 10;
  const mainY = mode === "reference" && stage !== "idle" ? 10 : 25;

  const switchMode = (next: "value" | "reference") => {
    setMode(next);
    setStage("idle");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => switchMode("reference")}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition ${
              mode === "reference"
                ? "bg-teal-700 text-white"
                : "border border-[#e6e4dd] bg-white text-[#181c25]"
            }`}
          >
            Pass by Reference (&amp;x, &amp;y)
          </button>
          <button
            type="button"
            onClick={() => switchMode("value")}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition ${
              mode === "value"
                ? "bg-amber-600 text-white"
                : "border border-[#e6e4dd] bg-white text-[#181c25]"
            }`}
          >
            Pass by Value (x, y copies)
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            setStage((s) =>
              s === "idle" ? "pushed" : s === "pushed" ? "returned" : "idle"
            )
          }
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#1e2438] px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-[#2a324d]"
        >
          <Layers className="h-3.5 w-3.5" />
          <span>
            {stage === "idle"
              ? "1. Call swap()"
              : stage === "pushed"
              ? "2. Return & Pop Frame"
              : "Reset Stack"}
          </span>
        </button>
      </div>

      {/* Call Stack Frames */}
      <div className="grid gap-3 sm:grid-cols-2">
        {/* main() Frame */}
        <div className="rounded-xl border-2 border-teal-600 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-teal-800">
              Stack Frame: main()
            </span>
            <span className="rounded bg-teal-50 px-2 py-0.5 font-mono text-[10px] font-bold text-teal-800">
              BOTTOM FRAME
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs">
            <div className="rounded-lg border border-[#e6e4dd] bg-[#f8f7f4] p-2.5">
              <div className="text-[10px] text-[#5a6270]">x (0x2000)</div>
              <div className="text-base font-bold text-[#181c25]">{mainX}</div>
            </div>
            <div className="rounded-lg border border-[#e6e4dd] bg-[#f8f7f4] p-2.5">
              <div className="text-[10px] text-[#5a6270]">y (0x2004)</div>
              <div className="text-base font-bold text-[#181c25]">{mainY}</div>
            </div>
          </div>
        </div>

        {/* swap() Frame */}
        <div
          className={`rounded-xl border-2 p-4 transition-all ${
            stage === "pushed"
              ? "border-amber-500 bg-amber-50/70"
              : "border-dashed border-[#d6d3c9] bg-white/70 opacity-75"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-[#181c25]">
              Stack Frame: swap()
            </span>
            <span className="rounded bg-[#eae8e1] px-2 py-0.5 font-mono text-[10px] font-bold text-[#5a6270]">
              {stage === "pushed"
                ? "ACTIVE ON TOP"
                : stage === "returned"
                ? "POPPED / FREED"
                : "NOT CALLED"}
            </span>
          </div>
          <p className="mt-3 text-xs text-[#5a6270]">
            {mode === "reference"
              ? stage === "idle"
                ? "Ready to receive addresses &x (0x2000) and &y (0x2004)."
                : "Dereferences *a and *b to swap original RAM in main()!"
              : stage === "idle"
              ? "Ready to receive copies of 10 and 25."
              : "Swapped only local copies a=25, b=10. Original x and y in main() stay 10 and 25!"}
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 05. POINTERS SIMULATOR                                                     */
/* -------------------------------------------------------------------------- */
function PointersSimulator() {
  const [xVal, setXVal] = useState(25);
  const [wildTrap, setWildTrap] = useState(false);
  const [actionNote, setActionNote] = useState(
    "p stores 0x1004 — the exact memory address of x."
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setWildTrap(false);
            setXVal(25);
            setActionNote("int x = 25; int *p = &x; → p points to 0x1004.");
          }}
          className="rounded-lg border border-[#e6e4dd] bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#181c25] hover:bg-[#f1f0eb]"
        >
          Reset (*p → 25)
        </button>
        <button
          type="button"
          onClick={() => {
            setWildTrap(false);
            setXVal(99);
            setActionNote("*p = 99; follows 0x1004 and overwrites x to 99!");
          }}
          className="rounded-lg bg-teal-700 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-teal-800"
        >
          Execute: *p = 99;
        </button>
        <button
          type="button"
          onClick={() => {
            setWildTrap(false);
            setXVal((v) => v + 10);
            setActionNote("*p += 10; increments x directly through pointer p.");
          }}
          className="rounded-lg bg-amber-600 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-amber-700"
        >
          Execute: *p += 10;
        </button>
        <button
          type="button"
          onClick={() => {
            setWildTrap((w) => !w);
            setActionNote(
              "int *p; *p = 5; without &x crashes (Segmentation Fault)!"
            );
          }}
          className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ${
            wildTrap
              ? "border-rose-500 bg-rose-600 text-white"
              : "border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100"
          }`}
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          <span>Wild Pointer Trap</span>
        </button>
      </div>

      <div className="grid items-center gap-4 sm:grid-cols-5">
        {/* Pointer Box */}
        <div
          className={`rounded-xl border-2 p-4 sm:col-span-2 ${
            wildTrap
              ? "border-rose-500 bg-rose-50"
              : "border-teal-600 bg-teal-50/70"
          }`}
        >
          <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase text-[#5a6270]">
            <span>Pointer p</span>
            <span>RAM 0x1008</span>
          </div>
          <div className="mt-2 font-mono text-lg font-bold text-[#181c25]">
            {wildTrap ? "0x???? (Garbage)" : "0x1004"}
          </div>
          <p className="mt-1 font-mono text-[11px] text-teal-800">
            {wildTrap ? "Uninitialized!" : "Value of p == &x"}
          </p>
        </div>

        {/* Arrow Connector */}
        <div className="flex flex-col items-center justify-center text-center">
          <ArrowRight
            className={`h-6 w-6 ${
              wildTrap ? "text-rose-500" : "text-amber-600"
            }`}
          />
          <span className="mt-1 font-mono text-[10px] font-bold text-[#5a6270]">
            {wildTrap ? "SEGFAULT!" : "*p dereference"}
          </span>
        </div>

        {/* Target Variable Box */}
        <div className="rounded-xl border-2 border-emerald-600 bg-white p-4 sm:col-span-2">
          <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase text-[#5a6270]">
            <span>Variable x</span>
            <span>RAM 0x1004</span>
          </div>
          <div className="mt-2 font-mono text-2xl font-bold text-emerald-700">
            {xVal}
          </div>
          <p className="mt-1 font-mono text-[11px] text-[#5a6270]">
            &amp;x == 0x1004
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-[#e6e4dd] bg-white px-4 py-2.5 font-mono text-xs text-[#181c25]">
        {actionNote}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 06. STRUCTURES SIMULATOR                                                   */
/* -------------------------------------------------------------------------- */
function StructsSimulator() {
  const [accessor, setAccessor] = useState<"dot" | "arrow">("dot");
  const [cgpa, setCgpa] = useState(8.9);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setAccessor("dot")}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold ${
              accessor === "dot"
                ? "bg-[#1e2438] text-white"
                : "border border-[#e6e4dd] bg-white text-[#181c25]"
            }`}
          >
            Dot Operator (s1.cgpa)
          </button>
          <button
            type="button"
            onClick={() => setAccessor("arrow")}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold ${
              accessor === "arrow"
                ? "bg-teal-700 text-white"
                : "border border-[#e6e4dd] bg-white text-[#181c25]"
            }`}
          >
            Arrow Operator (ptr-&gt;cgpa)
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            setCgpa((c) => (c >= 9.5 ? 8.9 : Number((c + 0.3).toFixed(1))))
          }
          className="rounded-lg bg-amber-600 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-amber-700"
        >
          Run: {accessor === "dot" ? "s1.cgpa += 0.3;" : "ptr->cgpa += 0.3;"}
        </button>
      </div>

      {/* Composite Struct Block */}
      <div className="rounded-2xl border border-[#1e2438] bg-white p-4">
        <div className="mb-3 flex items-center justify-between border-b border-[#f1f0eb] pb-2">
          <span className="font-mono text-xs font-bold text-[#181c25]">
            struct Student s1 (Grouped Memory Record)
          </span>
          <span className="rounded bg-teal-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-800">
            Base: 0x3000
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#e6e4dd] bg-[#f8f7f4] p-3">
            <p className="font-mono text-[10px] text-[#5a6270]">int roll (4B)</p>
            <p className="mt-1 font-mono text-base font-bold text-[#181c25]">
              101
            </p>
            <p className="mt-1 font-mono text-[11px] text-teal-700">
              {accessor === "dot" ? "s1.roll" : "ptr->roll"}
            </p>
          </div>
          <div className="rounded-xl border border-[#e6e4dd] bg-[#f8f7f4] p-3">
            <p className="font-mono text-[10px] text-[#5a6270]">
              char grade (1B)
            </p>
            <p className="mt-1 font-mono text-base font-bold text-[#181c25]">
              &apos;A&apos;
            </p>
            <p className="mt-1 font-mono text-[11px] text-teal-700">
              {accessor === "dot" ? "s1.grade" : "ptr->grade"}
            </p>
          </div>
          <div className="rounded-xl border-2 border-amber-400 bg-amber-50/70 p-3">
            <p className="font-mono text-[10px] text-amber-800">
              float cgpa (4B)
            </p>
            <p className="mt-1 font-mono text-base font-bold text-[#181c25]">
              {cgpa.toFixed(1)}
            </p>
            <p className="mt-1 font-mono text-[11px] font-bold text-amber-800">
              {accessor === "dot" ? "s1.cgpa" : "ptr->cgpa"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 07. FILE HANDLING SIMULATOR                                                */
/* -------------------------------------------------------------------------- */
function FileHandlingSimulator() {
  const [mode, setMode] = useState<"w" | "a" | "r">("w");
  const [isOpen, setIsOpen] = useState(false);
  const [diskLines, setDiskLines] = useState<string[]>(["Score: 80"]);

  const handleOpen = () => {
    setIsOpen(true);
    if (mode === "w") {
      setDiskLines([]);
    }
  };

  const handleAction = () => {
    if (!isOpen) return;
    if (mode === "w" || mode === "a") {
      setDiskLines((prev) => [...prev, `Score: ${85 + prev.length * 4}`]);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {[
            { id: "w" as const, label: '"w" Write (Erase old)' },
            { id: "a" as const, label: '"a" Append' },
            { id: "r" as const, label: '"r" Read' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                setIsOpen(false);
              }}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold ${
                mode === m.id
                  ? "bg-[#1e2438] text-white"
                  : "border border-[#e6e4dd] bg-white text-[#181c25]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpen}
            className="rounded-lg bg-teal-700 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-40"
          >
            1. fopen()
          </button>
          {mode !== "r" && (
            <button
              type="button"
              onClick={handleAction}
              disabled={!isOpen}
              className="rounded-lg bg-amber-600 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-40"
            >
              2. fprintf()
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            disabled={!isOpen}
            className="rounded-lg bg-emerald-600 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-40"
          >
            {mode === "r" ? "2. fclose(fp)" : "3. fclose(fp)"}
          </button>
        </div>
      </div>

      <div className="grid items-center gap-4 sm:grid-cols-5">
        <div className="rounded-xl border border-[#e6e4dd] bg-white p-4 sm:col-span-2">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#181c25]">
            <FileText className="h-4 w-4 text-teal-700" />
            <span>FILE *fp Stream</span>
          </div>
          <p className="mt-2 font-mono text-xs text-[#5a6270]">
            Status:{" "}
            <strong className={isOpen ? "text-emerald-700" : "text-[#5a6270]"}>
              {isOpen ? `OPEN ("${mode}")` : "CLOSED"}
            </strong>
          </p>
        </div>

        <div className="flex justify-center">
          <ArrowRight
            className={`h-6 w-6 ${
              isOpen ? "text-amber-600" : "text-[#d6d3c9]"
            }`}
          />
        </div>

        <div className="rounded-xl border border-[#2a3142] bg-[#141824] p-4 text-slate-100 sm:col-span-2">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-amber-300">
            <HardDrive className="h-4 w-4" />
            <span>Disk: student.txt</span>
          </div>
          <div className="mt-2 space-y-1 font-mono text-xs text-emerald-300">
            {diskLines.length === 0 ? (
              <span className="text-slate-500">
                (empty file — truncated by &quot;w&quot;)
              </span>
            ) : (
              diskLines.map((line, i) => <div key={i}>{line}</div>)
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* DISPATCHER                                                                 */
/* -------------------------------------------------------------------------- */
export function TopicSimulator({ topicId }: { topicId: TopicId }) {
  switch (topicId) {
    case "if-else":
      return <IfElseSimulator />;
    case "loops":
      return <LoopsSimulator />;
    case "arrays":
      return <ArraysSimulator />;
    case "functions":
      return <FunctionsSimulator />;
    case "pointers":
      return <PointersSimulator />;
    case "structs":
      return <StructsSimulator />;
    case "file-handling":
      return <FileHandlingSimulator />;
  }
}
