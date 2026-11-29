import React, { Suspense } from "react";
import { LearnStudio } from "@/components/LearnStudio";

export const metadata = {
  title: "C Studio | Interactive C Programming Lab",
};

export default function LearnPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 font-mono text-sm text-slate-600">
          Loading C Studio...
        </div>
      }
    >
      <LearnStudio />
    </Suspense>
  );
}
