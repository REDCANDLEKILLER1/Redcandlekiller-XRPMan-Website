"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface CopyButtonProps {
  value: string;
  /** Accessible label, e.g. "Copy issuer address". */
  label: string;
  className?: string;
}

/** Clipboard copy with a brief visual confirmation. */
export function CopyButton({ value, label, className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const onCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard can be unavailable (permissions, http). Non-critical.
    }
  }, [value]);

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={label}
      className={`inline-flex shrink-0 items-center gap-1 rounded-md border border-xr-steel px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-xr-mist transition hover:border-xr-green/50 hover:text-xr-green ${className}`}
    >
      {copied ? (
        <>
          <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Copied
        </>
      ) : (
        <>
          <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="9" y="9" width="11" height="11" rx="2" />
            <path d="M5 15V5a2 2 0 0 1 2-2h10" />
          </svg>
          Copy
        </>
      )}
    </button>
  );
}
