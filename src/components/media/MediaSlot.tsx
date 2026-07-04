import Image from "next/image";
import { getImageSlot } from "@/content/imageManifest";

interface MediaSlotProps {
  /** Stable manifest ID, e.g. "IMG-HOME-001". */
  id: string;
  className?: string;
  /** Fill-priority hint passed to next/image once real assets exist. */
  priority?: boolean;
}

const ASPECT_CLASS: Record<string, string> = {
  "16/9": "aspect-video",
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
  "3/4": "aspect-[3/4]",
  "21/9": "aspect-[21/9]",
};

/**
 * Image slot bound to the manifest. While `src` is null it renders a
 * deliberate placeholder panel (never a broken-image icon). Once an
 * approved asset is committed, setting `src` in the manifest swaps the
 * real image in with no component changes.
 */
export function MediaSlot({ id, className = "", priority = false }: MediaSlotProps) {
  const slot = getImageSlot(id);
  const isDev = process.env.NODE_ENV === "development";

  if (!slot) {
    // Unknown manifest ID — visible in dev, silent placeholder in prod.
    return (
      <div
        className={`relative flex aspect-video items-center justify-center overflow-hidden rounded-card border border-dashed border-severity-warning/50 bg-xr-panel ${className}`}
        role="img"
        aria-label="Missing image slot"
      >
        {isDev && (
          <span className="font-mono text-xs text-severity-warning">
            Unknown manifest ID: {id}
          </span>
        )}
      </div>
    );
  }

  const aspect = ASPECT_CLASS[slot.aspectRatio] ?? "aspect-video";

  if (slot.src) {
    return (
      <div className={`relative overflow-hidden rounded-card border border-xr-line ${aspect} ${className}`}>
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          priority={priority}
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {isDev && <SlotDevTag id={slot.id} ratio={slot.aspectRatio} />}
      </div>
    );
  }

  // Graceful missing-asset state: HUD-styled placeholder.
  return (
    <div
      role="img"
      aria-label={`${slot.alt} (artwork pending)`}
      className={`hud-corners relative flex items-center justify-center overflow-hidden rounded-card border border-xr-line bg-xr-panel bg-hud-grid bg-grid ${aspect} ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-green-fade" />
      <div className="relative flex flex-col items-center gap-2 px-4 text-center">
        <svg aria-hidden width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-xr-dim">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-xr-dim">
          Artwork pending
        </span>
      </div>
      {isDev && <SlotDevTag id={slot.id} ratio={slot.aspectRatio} />}
    </div>
  );
}

/** Development-only manifest ID tag so layout reviews can lock slots. */
function SlotDevTag({ id, ratio }: { id: string; ratio: string }) {
  return (
    <span className="absolute left-2 top-2 rounded-badge border border-xr-green/40 bg-black/80 px-1.5 py-0.5 font-mono text-[10px] text-xr-green">
      {id} · {ratio}
    </span>
  );
}
