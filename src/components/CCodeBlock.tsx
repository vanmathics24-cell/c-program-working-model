"use client";

import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

const C_KEYWORDS = new Set([
  "int",
  "float",
  "char",
  "double",
  "void",
  "struct",
  "typedef",
  "if",
  "else",
  "for",
  "while",
  "do",
  "return",
  "break",
  "continue",
  "sizeof",
  "FILE",
  "NULL",
  "EOF",
]);

function highlightCLine(line: string): React.ReactNode[] {
  const commentIdx = line.indexOf("//");
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

  const tokens = codePart.split(
    /(#include\s+<[^>]+>|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b[A-Za-z_]\w*\b|\b0x[0-9A-Fa-f]+\b|\b\d+(?:\.\d+)?f?\b)/g
  );

  const nodes: React.ReactNode[] = tokens.map((tok, i) => {
    if (!tok) return null;
    if (tok.startsWith("#include")) {
      return (
        <span key={i} className="text-indigo-300">
          {tok}
        </span>
      );
    }
    if (tok.startsWith('"') || tok.startsWith("'")) {
      return (
        <span key={i} className="text-emerald-300">
          {tok}
        </span>
      );
    }
    if (C_KEYWORDS.has(tok)) {
      return (
        <span key={i} className="font-semibold text-teal-300">
          {tok}
        </span>
      );
    }
    if (/^(0x[0-9A-Fa-f]+|\d+(?:\.\d+)?f?)$/.test(tok)) {
      return (
        <span key={i} className="text-amber-300">
          {tok}
        </span>
      );
    }
    if (
      tok === "printf" ||
      tok === "scanf" ||
      tok === "fopen" ||
      tok === "fclose" ||
      tok === "fprintf" ||
      tok === "fscanf" ||
      tok === "fgetc" ||
      tok === "main"
    ) {
      return (
        <span key={i} className="text-sky-300">
          {tok}
        </span>
      );
    }
    return (
      <span key={i} className="text-slate-100">
        {tok}
      </span>
    );
  });

  if (commentPart) {
    nodes.push(
      <span key="comment" className="italic text-slate-400">
        {commentPart}
      </span>
    );
  }
  return nodes;
}

interface CCodeBlockProps {
  title: string;
  lines: string[];
  highlightLines?: number[];
  output?: string;
  outputTitle?: string;
  footerSlot?: React.ReactNode;
}

export function CCodeBlock({
  title,
  lines,
  highlightLines = [],
  output,
  outputTitle = "CONSOLE OUTPUT",
  footerSlot,
}: CCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in sandboxed iframe
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#2a3142] bg-[#141824] shadow-sm">
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between border-b border-[#2a3142] bg-[#1c2233] px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500/60" />
          </div>
          <span className="font-mono text-xs font-medium text-slate-300">
            {title}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 transition hover:border-teal-400/60 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-teal-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-slate-400" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Lines */}
      <div className="overflow-x-auto py-3 font-mono text-[13px] leading-6">
        {lines.map((line, index) => {
          const lineNumber = index + 1;
          const active = highlightLines.includes(lineNumber);
          return (
            <div
              key={lineNumber}
              className={`flex items-start px-4 transition-colors duration-200 ${
                active
                  ? "border-l-2 border-teal-400 bg-teal-500/15"
                  : "border-l-2 border-transparent"
              }`}
            >
              <span
                className={`mr-4 w-5 shrink-0 select-none text-right text-xs leading-6 ${
                  active ? "font-bold text-teal-300" : "text-slate-600"
                }`}
              >
                {lineNumber}
              </span>
              <pre className="whitespace-pre">{highlightCLine(line)}</pre>
            </div>
          );
        })}
      </div>

      {/* Console Output */}
      {output !== undefined && (
        <div className="border-t border-[#2a3142] bg-[#10141f] px-4 py-3">
          <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-teal-400">
            <Terminal className="h-3.5 w-3.5" />
            <span>{outputTitle}</span>
          </div>
          <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-emerald-200">
            {output}
          </pre>
        </div>
      )}

      {footerSlot}
    </div>
  );
}
