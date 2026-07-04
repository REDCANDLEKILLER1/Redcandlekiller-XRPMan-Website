import type { Metadata } from "next";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Section } from "@/components/ui/Section";
import { storyBeats, storyIntro } from "@/content/history";

export const metadata: Metadata = {
  title: "Story",
  description:
    "The RedCandleKiller / XRPMan story — Louisiana roots, carpenter to builder, and the evolution from token to ecosystem.",
};

export default function StoryPage() {
  return (
    <>
      <Section eyebrow="Story" title={storyIntro.title} lead={storyIntro.body} />
      {storyBeats.map((beat, i) => (
        <Section
          key={beat.id}
          id={beat.id}
          eyebrow={`Chapter ${String(i + 1).padStart(2, "0")}`}
          title={beat.title}
          className="border-t border-xr-line"
        >
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <p className={`max-w-xl text-base leading-relaxed text-xr-mist ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              {beat.body}
            </p>
            {beat.imageId && (
              <MediaSlot id={beat.imageId} className={i % 2 === 1 ? "lg:order-1" : ""} />
            )}
          </div>
        </Section>
      ))}
    </>
  );
}
