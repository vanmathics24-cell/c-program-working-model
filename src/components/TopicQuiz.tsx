"use client";

import React from "react";
import { CheckCircle2, XCircle, Sparkles } from "lucide-react";
import { CTopic } from "@/data/c-topics";
import { useProgress } from "@/lib/progress";

export function TopicQuiz({ topic }: { topic: CTopic }) {
  const { state, hydrated, recordLessonAnswer } = useProgress();

  const savedAnswers = hydrated ? state.lessonChecks[topic.id] ?? {} : {};
  const correctMap = topic.quickCheck.map((q) => q.correctIndex);

  const answeredCount = Object.keys(savedAnswers).length;
  const correctCount = topic.quickCheck.reduce((acc, q, idx) => {
    return savedAnswers[idx] === q.correctIndex ? acc + 1 : acc;
  }, 0);
  const isMastered = hydrated && state.mastered.includes(topic.id);

  return (
    <div className="rounded-2xl border border-[#e6e4dd] bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f1f0eb] pb-4">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-teal-700">
            Quick Check Assessment
          </span>
          <h3 className="mt-0.5 font-display text-lg font-bold text-[#181c25]">
            Test Your Understanding ({topic.shortTitle})
          </h3>
        </div>

        <div
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-bold ${
            isMastered
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-[#f8f7f4] text-[#5a6270] border border-[#e6e4dd]"
          }`}
        >
          {isMastered && <Sparkles className="h-3.5 w-3.5" />}
          <span>
            {correctCount}/{topic.quickCheck.length} Correct
            {isMastered ? " · Mastered!" : ""}
          </span>
        </div>
      </div>

      <div className="mt-5 space-y-5">
        {topic.quickCheck.map((q, qIdx) => {
          const chosen = savedAnswers[qIdx];
          const hasChosen = chosen !== undefined;
          const isRight = chosen === q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-xl border border-[#e6e4dd] bg-[#f8f7f4] p-4"
            >
              <p className="text-sm font-semibold text-[#181c25]">
                <span className="mr-2 font-mono text-xs font-bold text-teal-700">
                  Q{qIdx + 1}.
                </span>
                {q.question}
              </p>

              {q.code && (
                <pre className="mt-3 overflow-x-auto rounded-lg bg-[#141824] p-3 font-mono text-xs leading-relaxed text-teal-100">
                  {q.code}
                </pre>
              )}

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const selected = chosen === optIdx;
                  const isCorrectOpt = optIdx === q.correctIndex;

                  let btnStyle =
                    "border-[#e6e4dd] bg-white text-[#181c25] hover:border-teal-600/60 hover:bg-teal-50/40";
                  if (hasChosen) {
                    if (isCorrectOpt) {
                      btnStyle =
                        "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
                    } else if (selected) {
                      btnStyle =
                        "border-rose-400 bg-rose-50 text-rose-900 font-semibold";
                    } else {
                      btnStyle = "border-[#e6e4dd] bg-white/60 text-[#5a6270]";
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() =>
                        recordLessonAnswer(
                          topic.id,
                          qIdx,
                          optIdx,
                          topic.quickCheck.length,
                          correctMap
                        )
                      }
                      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${btnStyle}`}
                    >
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current font-mono text-[10px] font-bold">
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="flex-1">{opt}</span>
                      {hasChosen && isCorrectOpt && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {hasChosen && selected && !isCorrectOpt && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasChosen && (
                <div
                  className={`mt-3 rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${
                    isRight
                      ? "bg-emerald-100/70 text-emerald-950"
                      : "bg-amber-100/70 text-amber-950"
                  }`}
                >
                  <strong>{isRight ? "Correct: " : "Review: "}</strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {answeredCount === topic.quickCheck.length && !isMastered && (
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900">
          Get all {topic.quickCheck.length} questions right to unlock the{" "}
          <strong>Mastered</strong> badge for {topic.shortTitle}! You can click
          any option above to retry.
        </p>
      )}
    </div>
  );
}
