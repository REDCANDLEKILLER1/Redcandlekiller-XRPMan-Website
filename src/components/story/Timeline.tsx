import { MediaSlot } from "@/components/media/MediaSlot";
import type { StoryEra } from "@/content/history";
import { publicOnly } from "@/content/provenance";

/**
 * Vertical timeline rail. On mobile it is a single stacked column;
 * on desktop the rail sits on the left with content to its right.
 * Only eras cleared for public render (provenance) are shown, and
 * only eras that carry an imageId show a MediaSlot.
 */
export function Timeline({ eras }: { eras: StoryEra[] }) {
  return (
    <ol className="relative space-y-10 border-l border-xr-steel pl-6 sm:space-y-14 sm:pl-8">
      {publicOnly(eras).map((era) => (
        <li key={era.id} id={era.id} className="relative scroll-mt-24">
          <span
            aria-hidden
            className="absolute -left-[calc(1.5rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-xr-green shadow-glow-sm sm:-left-[calc(2rem+5px)]"
          />
          <p className="hud-label mb-2">{era.marker}</p>
          <h2 className="text-xl font-bold text-xr-text">{era.title}</h2>
          <div className="mt-3 grid gap-5 lg:grid-cols-[1fr_20rem] lg:items-start">
            <p className="max-w-2xl text-sm leading-relaxed text-xr-mist">
              {era.body}
            </p>
            {era.imageId && <MediaSlot id={era.imageId} />}
          </div>
        </li>
      ))}
    </ol>
  );
}
