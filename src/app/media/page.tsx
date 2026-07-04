import type { Metadata } from "next";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { mediaCategories, mediaNote } from "@/content/media";

export const metadata: Metadata = {
  title: "Media",
  description:
    "The XRPMan creative universe — music, NFTs, comics, videos, promo art, and shows.",
};

export default function MediaPage() {
  return (
    <Section
      eyebrow="Media"
      title="The creative universe"
      lead={mediaNote}
    >
      <div className="mb-8">
        <MediaSlot id="IMG-HOME-008" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mediaCategories.map((cat) => (
          <Card key={cat.id}>
            <h2 className="text-base font-bold text-xr-text">{cat.name}</h2>
            <p className="mt-2 text-sm text-xr-mist">{cat.summary}</p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-xr-dim">
              Catalog pending verification
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
