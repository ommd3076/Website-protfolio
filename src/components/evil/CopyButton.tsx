import { useEffect, useRef, useState } from "react";

export function CopyButton({
  textToCopy,
  label = "Copy",
  copiedLabel = "Copied ✓",
  className = "",
}: {
  textToCopy: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        resetTimerRef.current = null;
      }, 2000);
    } catch {
      // Clipboard write may be denied in insecure or restricted contexts.
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={`Copy ${textToCopy}`}
      className={`inline-flex items-center gap-1.5 rounded-md border border-neutral-800 bg-neutral-900/80 px-2.5 py-1 font-mono text-[11px] text-neutral-300 transition-colors hover:border-neutral-600 hover:text-white select-none ${className}`}
    >
      <span aria-hidden="true" className="text-[10px] opacity-70">📋</span>
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
