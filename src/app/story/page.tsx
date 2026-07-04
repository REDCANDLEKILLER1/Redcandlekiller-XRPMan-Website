import type { Metadata } from "next";
import { Timeline } from "@/components/story/Timeline";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { storyIntro, storyTimeline, storyValues } from "@/content/history";
import { publicField } from "@/content/provenance";

export const metadata: Metadata = {
  title: "Story",
  description:
    "The RedCandleKiller / XRPMan story — Louisiana roots, carpenter to builder, and the evolution from token to ecosystem.",
};

export default function StoryPage() {
  return (
    <>
      <Section
        eyebrow={storyIntro.eyebrow}
        title={storyIntro.title}
        lead={publicField(storyIntro.sourceStatus, storyIntro.lead) ?? undefined}
      />

      <Section
        eyebrow="Timeline"
        title="How it happened"
        className="border-t border-xr-line"
      >
        <Timeline eras={storyTimeline} />
      </Section>

      <Section
        eyebrow="Philosophy"
        title={storyValues.title}
        className="border-t border-xr-line"
      >
        <Card hud className="max-w-2xl">
          <ul className="space-y-3 text-sm text-xr-mist">
            {storyValues.items.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-xr-green" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </Section>
    </>
  );
}
