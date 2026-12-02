import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface PlaceholderSlotProps {
  label: string;
  hint?: string;
  aspect?: "video" | "square" | "compact";
  className?: string;
}

/**
 * High-visibility technical placeholder card.
 * Styled intentionally so placeholder content cannot go live unnoticed.
 */
export function PlaceholderSlot({
  label,
  hint,
  aspect = "video",
  className,
}: PlaceholderSlotProps) {
  const heightClass =
    aspect === "compact"
      ? "min-h-24 p-4"
      : aspect === "square"
        ? "aspect-square p-5"
        : "aspect-video p-5";

  return (
    <div
      className={cn(
        "placeholder-slot flex flex-col items-center justify-center rounded-sm text-center",
        heightClass,
        className
      )}
    >
      <div className="inline-flex items-center gap-1.5 rounded-sm border border-amber-700/40 bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-900">
        <AlertTriangle className="size-3.5" aria-hidden="true" />
        <span>PLACEHOLDER SLOT</span>
      </div>
      <p className="mt-2 font-mono text-xs font-semibold text-amber-950 sm:text-sm">
        {label}
      </p>
      {hint && (
        <p className="mt-1 max-w-xs text-xs text-amber-900/80">{hint}</p>
      )}
    </div>
  );
}
