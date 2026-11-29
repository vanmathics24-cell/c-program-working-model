"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Printer,
  RotateCcw,
  ShieldCheck,
  Trophy,
  XCircle,
} from "lucide-react";
import { FINAL_ASSESSMENT_QUESTIONS } from "@/data/assessment";
import { useProgress } from "@/lib/progress";

type Mode = "guided" | "timed";

export function AssessmentStudio() {
  const total = FINAL_ASSESSMENT_QUESTIONS.length;
  const { state, hydrated, recordAssessmentScore, resetAssessment } =
    useProgress();

  const [mode, setMode] = useState<Mode>("guided");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600); // 10:00

  useEffect(() => {
    if (mode !== "timed" || submitted) return;
    if (secondsLeft <= 0) {
      const finalizeTimer = setTimeout(() => {
        const finalScore = FINAL_ASSESSMENT_QUESTIONS.reduce((acc, q, idx) => {
          return answers[idx] === q.correctIndex ? acc + 1 : acc;
        }, 0);
        setSubmitted(true);
        recordAssessmentScore(finalScore);
      }, 0);
      return () => clearTimeout(finalizeTimer);
    }
    const timer = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [mode, submitted, secondsLeft, answers, recordAssessmentScore]);

  const computeScore = (ansMap: Record<number, number>) =>
    FINAL_ASSESSMENT_QUESTIONS.reduce(
      (acc, q, idx) => (ansMap[idx] === q.correctIndex ? acc + 1 : acc),
      0
    );

  const handleSelectOption = (optIdx: number) => {
    if (submitted) return;
    const nextAnswers = { ...answers, [currentIdx]: optIdx };
    setAnswers(nextAnswers);

    if (mode === "guided" && Object.keys(nextAnswers).length === total) {
      recordAssessmentScore(computeScore(nextAnswers));
    }
  };

  const handleSubmitExam = () => {
    setSubmitted(true);
    recordAssessmentScore(computeScore(answers));
  };

  const handleRestart = (nextMode: Mode = mode) => {
    setMode(nextMode);
    setCurrentIdx(0);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(600);
    resetAssessment();
  };

  const q = FINAL_ASSESSMENT_QUESTIONS[currentIdx];
  const chosen = answers[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const currentScore = computeScore(answers);
  const showFeedbackNow =
    (mode === "guided" && chosen !== undefined) || submitted;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const bestScore = hydrated ? state.bestScore : null;
  const passed =
    (submitted || (mode === "guided" && answeredCount === total)) &&
    currentScore >= Math.ceil(total * 0.8);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Top Header + Best Score Card */}
      <div className="mb-6 flex flex-col justify-between gap-5 border-b border-[#e6e4dd] pb-6 lg:flex-row lg:items-center no-print">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-teal-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            B.Tech Final Self-Assessment
          </span>
          <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#181c25] sm:text-3xl">
            C Programming Mastery Exam
          </h1>
          <p className="mt-1 text-sm text-[#5a6270]">
            {total} curated questions covering If-Else, Loops, Arrays,
            Functions, Pointers, Structures &amp; File Handling.
          </p>
        </div>

        <div className="flex items-center justify-between gap-5 rounded-2xl border border-[#e6e4dd] bg-white px-5 py-3.5 shadow-xs">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5a6270]">
              Best Score
            </p>
            <p className="mt-0.5 font-display text-2xl font-bold text-[#181c25]">
              {bestScore !== null ? `${bestScore} / ${total}` : `— / ${total}`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleRestart(mode)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#d6d3c9] bg-[#f8f7f4] px-3.5 py-2 font-mono text-xs font-semibold text-[#181c25] transition hover:bg-[#f1f0eb]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restart test</span>
          </button>
        </div>
      </div>

      {/* Mode Switcher Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e6e4dd] bg-white p-3 shadow-xs no-print">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleRestart("guided")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
              mode === "guided"
                ? "bg-[#1e2438] text-white"
                : "bg-[#f3f2ed] text-[#5a6270] hover:bg-[#eae8e1]"
            }`}
          >
            Guided Mode (Instant Feedback)
          </button>
          <button
            type="button"
            onClick={() => handleRestart("timed")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
              mode === "timed"
                ? "bg-teal-700 text-white"
                : "bg-[#f3f2ed] text-[#5a6270] hover:bg-[#eae8e1]"
            }`}
          >
            Timed Exam Mode (10:00)
          </button>
        </div>

        {mode === "timed" && (
          <div
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-sm font-bold ${
              secondsLeft <= 60
                ? "bg-rose-100 text-rose-800"
                : "bg-teal-50 text-teal-900"
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>
              {mins}:{secs}
            </span>
          </div>
        )}
      </div>

      {/* Main 2-Column Assessment Layout */}
      <div className="grid gap-6 lg:grid-cols-12 no-print">
        {/* Left Question Map Sidebar */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-[#e6e4dd] bg-white p-5 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#5a6270]">
                Question Map
              </p>
              <span className="font-mono text-xs font-semibold text-teal-700">
                {answeredCount}/{total} answered
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {FINAL_ASSESSMENT_QUESTIONS.map((item, idx) => {
                const isCurrent = idx === currentIdx;
                const ans = answers[idx];
                const isAnswered = ans !== undefined;
                const showCorrectness =
                  (mode === "guided" && isAnswered) || submitted;
                const isCorrect = ans === item.correctIndex;

                let cellStyle =
                  "border-[#e6e4dd] bg-[#f8f7f4] text-[#181c25] hover:border-teal-600/60";
                if (showCorrectness && isAnswered) {
                  cellStyle = isCorrect
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : "border-rose-500 bg-rose-500 text-white";
                } else if (isAnswered) {
                  cellStyle = "border-teal-700 bg-teal-700 text-white";
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-10 rounded-xl border font-mono text-xs font-bold transition ${cellStyle} ${
                      isCurrent ? "ring-2 ring-amber-500 ring-offset-2" : ""
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {mode === "timed" && !submitted && (
              <button
                type="button"
                onClick={handleSubmitExam}
                className="mt-5 w-full rounded-xl bg-teal-700 py-2.5 text-sm font-bold text-white transition hover:bg-teal-800"
              >
                Submit Timed Exam ({answeredCount}/{total})
              </button>
            )}
          </div>

          <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-amber-800">
              ✦ B.Tech Marking Guide
            </p>
            <ul className="mt-2.5 space-y-1.5 text-xs text-[#5a6270]">
              <li>• 1 mark per correct answer (no negative marking).</li>
              <li>• Score 12/15 (80%) or higher to unlock the Honor Badge.</li>
              <li>• Progress saves locally in your browser automatically.</li>
            </ul>
          </div>
        </aside>

        {/* Right Active Question Card */}
        <div className="space-y-4 lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-[#e6e4dd] bg-white shadow-xs">
            {/* Progress Top Strip */}
            <div className="h-1.5 bg-[#f1f0eb]">
              <div
                className="h-full bg-teal-700 transition-all duration-300"
                style={{
                  width: `${((currentIdx + 1) / total) * 100}%`,
                }}
              />
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-teal-50 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-teal-800 border border-teal-200/70">
                  {q.topicLabel}
                </span>
                <span className="font-mono text-xs font-bold text-[#5a6270]">
                  QUESTION {String(currentIdx + 1).padStart(2, "0")} / {total}
                </span>
              </div>

              <h2 className="mt-4 font-display text-lg font-bold leading-snug text-[#181c25] sm:text-xl">
                {q.question}
              </h2>

              {q.code && (
                <pre className="mt-4 overflow-x-auto rounded-xl bg-[#141824] p-4 font-mono text-xs leading-relaxed text-teal-100 sm:text-sm">
                  {q.code}
                </pre>
              )}

              <div className="mt-5 space-y-2.5">
                {q.options.map((opt, optIdx) => {
                  const selected = chosen === optIdx;
                  const isCorrectOpt = optIdx === q.correctIndex;

                  let rowStyle =
                    "border-[#e6e4dd] bg-white text-[#181c25] hover:border-teal-600/60 hover:bg-teal-50/30";
                  if (showFeedbackNow) {
                    if (isCorrectOpt) {
                      rowStyle =
                        "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
                    } else if (selected) {
                      rowStyle =
                        "border-rose-400 bg-rose-50 text-rose-900 font-semibold";
                    } else {
                      rowStyle =
                        "border-[#e6e4dd] bg-[#f8f7f4]/60 text-[#5a6270]";
                    }
                  } else if (selected) {
                    rowStyle =
                      "border-teal-700 bg-teal-50 text-teal-950 font-semibold";
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleSelectOption(optIdx)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition ${rowStyle}`}
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current font-mono text-xs font-bold">
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="flex-1">{opt}</span>
                      {showFeedbackNow && isCorrectOpt && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                      )}
                      {showFeedbackNow && selected && !isCorrectOpt && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {showFeedbackNow && (
                <div
                  className={`mt-5 rounded-xl p-4 text-xs leading-relaxed sm:text-sm ${
                    chosen === q.correctIndex
                      ? "bg-emerald-100/70 text-emerald-950"
                      : "bg-amber-100/70 text-amber-950"
                  }`}
                >
                  <strong>
                    {chosen === q.correctIndex ? "Correct! " : "Explanation: "}
                  </strong>
                  {q.explanation}
                </div>
              )}

              {/* Bottom Navigation */}
              <div className="mt-6 flex items-center justify-between border-t border-[#f1f0eb] pt-5">
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  disabled={currentIdx === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#d6d3c9] px-4 py-2 text-xs font-semibold text-[#181c25] hover:bg-[#f1f0eb] disabled:opacity-40 sm:text-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>

                {currentIdx < total - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIdx((i) => Math.min(total - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e2438] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2a324d] sm:text-sm"
                  >
                    <span>Next question</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : mode === "timed" && !submitted ? (
                  <button
                    type="button"
                    onClick={handleSubmitExam}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-5 py-2 text-xs font-semibold text-white hover:bg-teal-800 sm:text-sm"
                  >
                    <span>Finish &amp; Grade</span>
                    <Trophy className="h-4 w-4" />
                  </button>
                ) : (
                  <Link
                    href="/learn"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 sm:text-sm"
                  >
                    <span>Review C Studio</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#e6e4dd] bg-white px-4 py-2.5 text-center font-mono text-[11px] text-[#5a6270]">
            Progress and best score are stored locally in your browser (no login
            required).
          </div>
        </div>
      </div>

      {/* Results & Printable Honor Certificate Banner (when finished) */}
      {(submitted || (mode === "guided" && answeredCount === total)) && (
        <div className="mt-8 rounded-2xl border-2 border-emerald-500 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Award className="h-7 w-7" />
              </div>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700">
                  {passed
                    ? "B.Tech C Lab — Honor Certificate Unlocked"
                    : "Assessment Complete"}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#181c25]">
                  Your Score: {currentScore} / {total} (
                  {Math.round((currentScore / total) * 100)}%)
                </h3>
                <p className="mt-1 text-sm text-[#5a6270]">
                  C Programming • B.Tech Interactive Learning Lab • Developed by
                  A. Vanmathi, AP/AIML
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1e2438] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2a324d] no-print"
            >
              <Printer className="h-4 w-4" />
              <span>Print Score Summary</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
