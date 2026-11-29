"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useProgress } from "@/lib/progress";
import { C_TOPICS } from "@/data/c-topics";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/learn", label: "C Studio" },
  { href: "/assessment", label: "Assessment" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { state, hydrated } = useProgress();

  const masteredCount = hydrated ? state.mastered.length : 0;
  const bestScore = hydrated ? state.bestScore : null;

  return (
    <header className="sticky top-0 z-40 border-b border-[#e6e4dd] bg-white/90 backdrop-blur-md no-print">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left Brand Lockup */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
          <div className="leading-tight">
            <div className="font-display text-base font-bold tracking-tight text-[#181c25]">
              C Programming
            </div>
            <div className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-teal-700">
              B.Tech Lab
            </div>
          </div>
        </Link>

        {/* Center Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-[#e6e4dd] bg-[#f1f0eb] p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#1e2438] text-white shadow-xs"
                    : "text-[#5a6270] hover:text-[#181c25] hover:bg-white/70"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Compact Progress Pill + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/learn"
            className="hidden items-center rounded-full border border-[#e6e4dd] bg-[#f8f7f4] px-3.5 py-1.5 font-mono text-xs font-medium text-[#181c25] transition hover:border-teal-600/40 hover:bg-teal-50/50 sm:inline-flex"
          >
            {masteredCount}/{C_TOPICS.length} · Best {bestScore ?? "—"}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e6e4dd] bg-white text-[#181c25] hover:bg-[#f8f7f4] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[#2a3142] bg-[#1e2438] px-4 py-4 text-white md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-teal-700 text-white"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-2 border-t border-white/10 pt-3 font-mono text-xs text-slate-300">
              {masteredCount}/{C_TOPICS.length} Mastered · Best {bestScore ?? "—"}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
