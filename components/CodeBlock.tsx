"use client";

import { useState } from "react";
import Link from "next/link";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import cpp from "react-syntax-highlighter/dist/cjs/languages/prism/cpp";
import c from "react-syntax-highlighter/dist/cjs/languages/prism/c";
import bash from "react-syntax-highlighter/dist/cjs/languages/prism/bash";
import sql from "react-syntax-highlighter/dist/cjs/languages/prism/sql";
import python from "react-syntax-highlighter/dist/cjs/languages/prism/python";
import javascript from "react-syntax-highlighter/dist/cjs/languages/prism/javascript";
import json from "react-syntax-highlighter/dist/cjs/languages/prism/json";
import { Copy, Check, Play, Code2 } from "lucide-react";
import { etmSyntaxTheme } from "@/lib/syntax-theme";

SyntaxHighlighter.registerLanguage("cpp", cpp);
SyntaxHighlighter.registerLanguage("c", c);
SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("sql", sql);
SyntaxHighlighter.registerLanguage("python", python);
SyntaxHighlighter.registerLanguage("javascript", javascript);
SyntaxHighlighter.registerLanguage("json", json);

const LANG_MAP: Record<string, string> = {
  cpp: "cpp",
  c: "c",
  h: "cpp",
  hpp: "cpp",
  bash: "bash",
  shell: "bash",
  sh: "bash",
  terminal: "bash",
  sql: "sql",
  python: "python",
  py: "python",
  javascript: "javascript",
  js: "javascript",
  json: "json",
  text: "text",
};

const LANG_LABEL: Record<string, string> = {
  cpp: "C++",
  c: "C",
  h: "C++",
  hpp: "C++",
  bash: "Terminal",
  shell: "Terminal",
  sh: "Terminal",
  terminal: "Terminal",
  sql: "SQL",
  python: "Python",
  py: "Python",
  javascript: "JavaScript",
  js: "JavaScript",
  json: "JSON",
  text: "Text",
};

export default function CodeBlock({
  code,
  language = "cpp",
  title,
}: {
  code: string;
  language?: string;
  title?: string;
}) {
  const [copied, setCopied] = useState(false);
  const lang = LANG_MAP[language.toLowerCase()] ?? "text";
  const isHighlighted = lang !== "text";
  const lines = code.split("\n").length;
  const showLines = lines > 5;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="my-6 overflow-hidden border border-white/15 bg-[rgb(var(--color-code-bg))] transition-shadow hover:shadow-[0_0_0_1px_rgb(var(--color-accent)/0.25)]"
      dir="ltr"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-rose-500/70" />
            <span className="h-3 w-3 rounded-full bg-amber-400/70" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
          </span>
          <span
            className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400"
            dir="auto"
          >
            {title || LANG_LABEL[lang] || language}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCopy}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-slate-300 transition-colors hover:bg-white/10"
            aria-label="Copy code"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
          </button>
          <Link
            href={`/playground?code=${encodeURIComponent(code)}`}
            className="editorial-cta flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 bg-cyan-500/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-cyan-300 transition-colors hover:bg-cyan-500/20"
            aria-label="Run in playground"
          >
            <Play className="h-4 w-4" />
            <span className="hidden sm:inline">Run</span>
          </Link>
        </div>
      </div>

      <div tabIndex={0} role="region" aria-label="Code snippet" className="code-scroll overflow-x-auto p-3 sm:p-4 text-[12.5px] sm:text-sm leading-6">
        {isHighlighted ? (
          <SyntaxHighlighter
            language={lang}
            style={etmSyntaxTheme}
            showLineNumbers={showLines}
            customStyle={{
              background: "transparent",
              margin: 0,
              padding: 0,
              overflow: "visible",
              fontFamily: "var(--font-mono)",
              fontSize: "0.875rem",
            }}
            codeTagProps={{
              style: { fontFamily: "var(--font-mono)" },
            }}
          >
            {code}
          </SyntaxHighlighter>
        ) : (
          <pre className="font-mono text-slate-200 whitespace-pre">
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
