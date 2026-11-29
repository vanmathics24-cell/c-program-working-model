"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Play, ArrowRight } from "lucide-react";

interface PreviewMode {
  id: string;
  label: string;
  topicHref: string;
  codePill: string;
  nodes: { title: string; value: string; role: "source" | "active" | "result" }[];
  caption: string;
}

const PREVIEW_MODES: PreviewMode[] = [
  {
    id: "if-else",
    label: "If-Else",
    topicHref: "/learn?topic=if-else",
    codePill: "if (marks >= 75)",
    nodes: [
      { title: "Input", value: "marks = 82", role: "source" },
      { title: "Condition", value: "82 >= 75 → TRUE", role: "active" },
      { title: "Branch", value: 'printf("A+")', role: "result" },
    ],
    caption: "Evaluates true/false gates from top to bottom and enters the first match.",
  },
  {
    id: "loops",
    label: "Loops",
    topicHref: "/learn?topic=loops",
    codePill: "for (i = 1; i <= 3; i++)",
    nodes: [
      { title: "Init", value: "i = 1, sum = 0", role: "source" },
      { title: "Iterate ×3", value: "sum += 1 + 2 + 3", role: "active" },
      { title: "Exit", value: "sum == 6", role: "result" },
    ],
    caption: "Repeats cleanly until the loop condition turns 0 (false).",
  },
  {
    id: "pointers",
    label: "Pointers",
    topicHref: "/learn?topic=pointers",
    codePill: "int *p = &x; *p = 99;",
    nodes: [
      { title: "Variable x", value: "0x1004 : 25", role: "source" },
      { title: "Pointer p", value: "holds 0x1004", role: "active" },
      { title: "Dereference *p", value: "x becomes 99", role: "result" },
    ],
    caption: "Pointers hold exact RAM addresses so *p edits the original variable.",
  },
  {
    id: "structs",
    label: "Structs",
    topicHref: "/learn?topic=structs",
    codePill: "ptr->cgpa = 9.2f;",
    nodes: [
      { title: "struct Student", value: "roll: 101", role: "source" },
      { title: "Mixed Fields", value: "grade: 'A'", role: "active" },
      { title: "Dot / Arrow", value: "cgpa: 9.2", role: "result" },
    ],
    caption: "Packs int, char, and float fields into one custom student record.",
  },
  {
    id: "files",
    label: "Files",
    topicHref: "/learn?topic=file-handling",
    codePill: 'fopen("log.txt", "w")',
    nodes: [
      { title: "FILE *fp", value: 'mode: "w"', role: "source" },
      { title: "fprintf()", value: '"Marks: 95"', role: "active" },
      { title: "fclose(fp)", value: "Saved on Disk", role: "result" },
    ],
    caption: "Streams data from RAM to persistent disk storage and flushes cleanly.",
  },
];

export function HeroPreview() {
  const [selected, setSelected] = useState(0);
  const [pulseStep, setPulseStep] = useState<number | null>(null);

  const activeMode = PREVIEW_MODES[selected];

  const triggerPulse = () => {
    setPulseStep(0);
    setTimeout(() => setPulseStep(1), 450);
    setTimeout(() => setPulseStep(2), 900);
    setTimeout(() => setPulseStep(null), 1600);
  };

  return (
    <div className="rounded-2xl border border-[#e6e4dd] bg-white p-5 shadow-sm">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2 border-b border-[#f1f0eb] pb-3.5">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5a6270]">
          Preview
        </span>

        <button
          type="button"
          onClick={triggerPulse}
          className="inline-flex items-center gap-1.5 rounded-full bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800 active:scale-95"
        >
          <Play className="h-3 w-3 fill-current" />
          <span>Animate</span>
        </button>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {PREVIEW_MODES.map((mode, idx) => (
          <button
            key={mode.id}
            type="button"
            onClick={() => {
              setSelected(idx);
              setPulseStep(null);
            }}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
              selected === idx
                ? "bg-[#1e2438] text-white"
                : "bg-[#f3f2ed] text-[#5a6270] hover:bg-[#eae8e1] hover:text-[#181c25]"
            }`}
          >
            {mode.label}
          </button>
        ))}
      </div>

      {/* Visual Node Flow Diagram */}
      <div className="mt-4 rounded-xl border border-[#e6e4dd] bg-[#f8f7f4] p-4">
        <div className="flex flex-col gap-2.5">
          {activeMode.nodes.map((node, idx) => {
            const isHighlighted = pulseStep === idx;
            const roleStyle =
              node.role === "source"
                ? "border-[#e6e4dd] bg-white text-[#181c25]"
                : node.role === "active"
                ? "border-teal-200 bg-teal-50/70 text-[#181c25]"
                : "border-emerald-200 bg-emerald-50/70 text-[#181c25]";

            return (
              <React.Fragment key={node.title}>
                <div
                  className={`flex items-center justify-between rounded-xl border px-4 py-2.5 transition-all duration-300 ${roleStyle} ${
                    isHighlighted
                      ? "ring-2 ring-teal-600 ring-offset-2"
                      : ""
                  }`}
                >
                  <p className="font-mono text-xs font-medium text-[#5a6270]">
                    {node.title}
                  </p>
                  <p className="font-mono text-sm font-semibold text-[#181c25]">
                    {node.value}
                  </p>
                </div>
                {idx < activeMode.nodes.length - 1 && (
                  <div className="flex justify-center" aria-hidden="true">
                    <div
                      className={`h-3 w-0.5 transition-colors ${
                        pulseStep === idx ? "bg-teal-600" : "bg-[#d6d3c9]"
                      }`}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Footer Caption */}
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <code className="inline-block rounded-md border border-[#e6e4dd] bg-[#f8f7f4] px-2 py-0.5 font-mono text-xs font-medium text-teal-800">
            {activeMode.codePill}
          </code>
          <p className="text-xs text-[#5a6270]">{activeMode.caption}</p>
        </div>

        <Link
          href={activeMode.topicHref}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-900"
        >
          <span>Open Lab</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
