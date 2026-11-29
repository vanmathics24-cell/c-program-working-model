import React from "react";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { C_TOPICS } from "@/data/c-topics";
import { BTECH_EXAM_RULES } from "@/data/assessment";
import { HeroPreview } from "@/components/HeroPreview";
import { HomeTraceSection } from "@/components/HomeTraceSection";

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 font-mono text-xs font-semibold text-teal-800">
              B.Tech 1st Year · C Programming
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#181c25] sm:text-5xl">
              Learn C Visually.{" "}
              <span className="text-teal-700">Step by Step.</span>
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#5a6270]">
              An interactive visual lab designed for 1st-year B.Tech beginners.
              Explore how C decisions, loops, arrays, functions, pointers,
              structs, and file streams work in memory.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/learn"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-800"
              >
                <span>Open C Studio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/assessment"
                className="inline-flex items-center gap-2 rounded-xl border border-[#d6d3c9] bg-white px-6 py-3 text-sm font-bold text-[#181c25] transition hover:bg-[#f1f0eb]"
              >
                <span>Final Assessment</span>
              </Link>
            </div>

            <p className="mt-6 font-mono text-xs text-[#5a6270]">
              7 Interactive Modules · Visual Diagrams · 15-Question Exam
            </p>
          </div>

          {/* Right Live Preview Card */}
          <div className="lg:col-span-6">
            <HeroPreview />
          </div>
        </div>
      </section>

      {/* 2. Prominent Faculty / Author Spotlight Section */}
      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#e6e4dd] border-l-4 border-l-teal-700 bg-white p-6 shadow-sm sm:p-7 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 border border-teal-200/70">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-teal-700">
                Developed By · Faculty Showcase
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1e2438] sm:text-3xl">
                A. Vanmathi
              </h2>
              <p className="mt-0.5 font-mono text-xs font-semibold text-amber-700 sm:text-sm">
                AP / AIML · Assistant Professor, AIML · B.Tech C Programming
              </p>
            </div>
          </div>

          <div className="max-w-md space-y-2.5 md:text-right">
            <p className="text-sm leading-relaxed text-[#5a6270]">
              Designed as an interactive visual showcase to help 1st-year B.Tech
              students build clear mental models of C Programming.
            </p>
            <span className="inline-block rounded-full border border-[#e6e4dd] bg-[#f8f7f4] px-3 py-1 font-mono text-[11px] font-semibold text-[#1e2438]">
              C Programming · B.Tech
            </span>
          </div>
        </div>
      </section>

      {/* 3. Interactive Step-by-Step C Code Trace (contains the single simple Hidden D) */}
      <HomeTraceSection />

      {/* 4. Clean 7-Module Curriculum Grid */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-teal-700">
              Curriculum
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#181c25] sm:text-3xl">
              7 Interactive C Labs
            </h2>
          </div>
          <Link
            href="/learn"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-900"
          >
            <span>Open Full C Studio</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {C_TOPICS.map((topic, idx) => (
            <Link
              key={topic.id}
              href={`/learn?topic=${topic.id}`}
              className={`group flex flex-col justify-between rounded-2xl border border-[#e6e4dd] bg-white p-5 transition hover:border-teal-600/60 hover:shadow-sm ${
                idx === C_TOPICS.length - 1
                  ? "sm:col-span-2 lg:col-span-1"
                  : ""
              }`}
            >
              <div>
                <span className="font-mono text-xs font-bold text-teal-700">
                  {topic.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#181c25] group-hover:text-teal-700">
                  {topic.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5a6270] sm:text-sm">
                  {topic.tagline}
                </p>
              </div>

              <div className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-bold text-teal-700">
                <span>Open Lab</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. 4 B.Tech Exam Golden Rules */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-6">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700">
            Quick Reference
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#181c25] sm:text-3xl">
            4 Golden Rules for B.Tech C Exams
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {BTECH_EXAM_RULES.map((rule) => (
            <div
              key={rule.title}
              className={`rounded-2xl border border-[#e6e4dd] border-t-2 bg-white p-5 ${
                rule.accent === "cobalt"
                  ? "border-t-teal-700"
                  : "border-t-amber-600"
              }`}
            >
              <span
                className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                  rule.accent === "cobalt"
                    ? "text-teal-700"
                    : "text-amber-700"
                }`}
              >
                {rule.tag}
              </span>
              <h3 className="mt-1.5 font-display text-base font-bold text-[#181c25] sm:text-lg">
                {rule.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5a6270]">
                {rule.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Compact Bottom CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 rounded-2xl bg-[#1e2438] p-7 text-white sm:p-9 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Ready to Practice All 7 C Modules?
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Step through interactive memory diagrams, trace C execution, and
              test your score in the 15-question assessment.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-500"
            >
              <span>Open C Studio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/assessment"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
            >
              <span>Take Assessment</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
