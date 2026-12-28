"use client";

import { MessageCircleQuestion } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Shows an Ask button next to any text the reader selects inside it. */
export function SelectToAsk({ onAsk, children }: { onAsk: (text: string) => void; children: ReactNode }) {
  const area = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<{ text: string; top: number; left: number } | null>(null);

  useEffect(() => {
    function read() {
      const selection = document.getSelection();
      const text = selection?.toString().trim().replace(/\s+/g, " ") ?? "";
      if (!selection?.rangeCount || text.length < 2 || !area.current) return setPicked(null);
      const range = selection.getRangeAt(0);
      if (!area.current.contains(range.commonAncestorContainer)) return setPicked(null);
      const box = range.getBoundingClientRect();
      const base = area.current.getBoundingClientRect();
      // Below the text, so it does not cover the phone's own copy menu.
      setPicked({
        text: text.slice(0, 600),
        top: box.bottom - base.top + 8,
        left: Math.min(Math.max(box.left + box.width / 2 - base.left, 44), base.width - 44),
      });
    }
    document.addEventListener("selectionchange", read);
    return () => document.removeEventListener("selectionchange", read);
  }, []);

  return (
    <div ref={area} className="relative">
      {children}
      {picked && (
        <button
          type="button"
          style={{ top: picked.top, left: picked.left }}
          onPointerDown={(e) => e.preventDefault()}
          onClick={() => {
            onAsk(picked.text);
            document.getSelection()?.removeAllRanges();
            setPicked(null);
          }}
          className="absolute z-20 flex min-h-10 -translate-x-1/2 items-center gap-2 rounded-md bg-ink px-4 text-sm font-medium text-bg shadow-lg"
        >
          <MessageCircleQuestion className="size-4" aria-hidden />
          Ask
        </button>
      )}
    </div>
  );
}
