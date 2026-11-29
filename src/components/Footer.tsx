import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-[#e6e4dd] bg-white no-print">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-7 text-center sm:px-6 md:flex-row md:text-left">
        <div className="flex items-center gap-3">
          <BrandMark className="h-8 w-8" />
          <div>
            <p className="font-display text-sm font-bold text-[#181c25]">
              C Programming
            </p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#5a6270]">
              B.Tech 1st Year Lab
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-0.5 text-xs sm:text-sm">
          <p className="font-medium text-[#5a6270]">
            Developed by{" "}
            <span className="font-semibold text-[#181c25]">
              A. Vanmathi, AP/AIML
            </span>
          </p>
          <p className="font-mono text-[11px] text-teal-700">
            C Programming · B.Tech
          </p>
        </div>

        <div className="flex items-center gap-5 text-sm font-semibold text-[#5a6270]">
          <Link href="/" className="hover:text-teal-700 transition">
            Overview
          </Link>
          <Link href="/learn" className="hover:text-teal-700 transition">
            C Studio
          </Link>
          <Link href="/assessment" className="hover:text-teal-700 transition">
            Assessment
          </Link>
        </div>
      </div>
    </footer>
  );
}
