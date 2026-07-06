import Image from "next/image";
import { getImageSlot } from "@/content/imageManifest";

interface MediaSlotProps {
  /** Stable manifest ID, e.g. "IMG-HOME-001". */
  id: string;
  className?: string;
  priority?: boolean;
}

/**
 * Image slot bound to the locked manifest. Aspect ratio (responsive)
 * comes from the slot's `aspectClass`, so the reserved space matches
 * the intended crop on mobile and desktop before any art exists.
 * While `src` is null it renders a deliberate placeholder (never a
 * broken-image icon). Committing an approved asset and setting `src`
 * in the manifest swaps the real image in with no component changes.
 */
export function MediaSlot({ id, className = "", priority = false }: MediaSlotProps) {
  const slot = getImageSlot(id);
  const isDev = process.env.NODE_ENV === "development";

  if (!slot) {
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

  if (slot.src) {
    return (
      <div
        className={`relative overflow-hidden rounded-card border border-xr-line ${slot.aspectClass} ${className}`}
      >
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="object-cover"
          style={slot.objectPosition ? { objectPosition: slot.objectPosition } : undefined}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 800px"
        />
        {isDev && <SlotDevTag slot={slot} />}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${slot.alt} (artwork pending)`}
      className={`hud-corners relative flex items-center justify-center overflow-hidden rounded-card border border-xr-line bg-xr-panel bg-hud-grid bg-grid ${slot.aspectClass} ${className}`}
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
      {isDev && <SlotDevTag slot={slot} />}
    </div>
  );
}

/** Development-only tag exposing the locked slot spec for layout review. */
function SlotDevTag({ slot }: { slot: NonNullable<ReturnType<typeof getImageSlot>> }) {
  return (
    <span className="absolute left-2 top-2 rounded-badge border border-xr-green/40 bg-black/80 px-1.5 py-0.5 font-mono text-[10px] leading-tight text-xr-green">
      {slot.id} · ↕{slot.mobile.aspectRatio} / ↔{slot.desktop.aspectRatio}
      {slot.separateArt ? " · 2×art" : ""}
    </span>
  );
}
