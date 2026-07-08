import type { Metadata } from "next";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import {
  mediaCategories,
  mediaNote,
  nftCollections,
  nftMarketplaceNote,
} from "@/content/media";

export const metadata: Metadata = {
  title: "Media",
  description:
    "The XRPMan creative universe — music, comics, NFTs, videos, games, and promo art.",
};

export default function MediaPage() {
  return (
    <Section eyebrow="Media" title="The creative universe" lead={mediaNote}>
      <div className="mb-10">
        <MediaSlot id="IMG-HOME-008" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mediaCategories.map((cat) => {
          const collections =
            cat.id === "nfts" ? nftCollections : [];

          return (
            <Card key={cat.id} hud>
              <h2 className="text-base font-bold text-xr-text">{cat.name}</h2>
              <p className="mt-2 text-sm text-xr-mist">{cat.summary}</p>
              {collections.length > 0 ? (
                <>
                  <ul className="mt-3 space-y-1.5">
                    {collections.map((c) => (
                      <li key={c.id} className="flex flex-wrap items-baseline gap-x-2">
                        <ExternalLink href={c.url} className="text-sm font-semibold">
                          {c.name}
                        </ExternalLink>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-xr-dim">
                          on {c.marketplace}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-xr-dim">{nftMarketplaceNote}</p>
                </>
              ) : (
                <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-xr-dim">
                  Catalog pending verification
                </p>
              )}
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
