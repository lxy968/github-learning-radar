"use client";

import { useState } from "react";
import { Check, Clipboard } from "lucide-react";

// Render only the code syntax used by the learning plans. All content stays plain text.
export function StudyText({ text }: { text: string }) {
  return text.split(/(```[^\n`]*\r?\n[\s\S]*?```|`[^`\n]+`)/g).map((part, i) => {
    if (part.startsWith("```") && part.endsWith("```") && part.includes("\n")) {
      const newline = part.indexOf("\n");
      const code = part.slice(newline + 1, -3).replace(/\r?\n$/, "");
      return <CodeBlock key={i} language={part.slice(3, newline).trim()} code={code} />;
    }
    if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
      return <code key={i} className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.92em] text-slate-900">{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [label, setLabel] = useState("复制代码");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setLabel("已复制");
    } catch {
      setLabel("请手动复制");
    }
    window.setTimeout(() => setLabel("复制代码"), 2200);
  }
  return (
    <div className="mt-2 min-w-0 overflow-hidden rounded-md bg-slate-950 text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-700 px-3 text-xs">
        <span className="truncate font-mono text-slate-300">{language || "代码"}</span>
        <button type="button" onClick={copy} aria-live="polite" className="focus-ring inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded px-1 hover:text-blue-200">
          {label === "已复制" ? <Check size={14} /> : <Clipboard size={14} />}{label}
        </button>
      </div>
      <pre tabIndex={0} className="focus-ring overflow-x-auto p-3 font-mono text-xs leading-5"><code>{code}</code></pre>
    </div>
  );
}
