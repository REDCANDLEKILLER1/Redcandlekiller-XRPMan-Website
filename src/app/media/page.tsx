import type { Metadata } from "next";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import {
  comicsSite,
  mediaCategories,
  mediaNote,
  musicTracks,
  nftCollections,
  nftMarketplaceNote,
  videosChannel,
} from "@/content/media";

export const metadata: Metadata = {
  title: "Media",
  description:
    "The XRPMan creative universe — music, comics, NFTs, and videos.",
};

export default function MediaPage() {
  return (
    <Section eyebrow="Media" title="The creative universe" lead={mediaNote}>
      <div className="mb-10">
        <MediaSlot id="IMG-HOME-008" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mediaCategories.map((cat) => {
          // Categories that link to a single official destination.
          const singleLink: Record<
            string,
            { cta: string; url: string; label: string; note: string }
          > = {
            comics: { cta: "Read", ...comicsSite },
            videos: { cta: "Watch", ...videosChannel },
          };
          const single = singleLink[cat.id];

          return (
            <Card key={cat.id} hud>
              <h2 className="text-base font-bold text-xr-text">{cat.name}</h2>
              <p className="mt-2 text-sm text-xr-mist">{cat.summary}</p>

              {cat.id === "music" && musicTracks.length > 0 ? (
                <ul className="mt-3 space-y-4">
                  {musicTracks.map((t) => (
                    <li key={t.id}>
                      <p className="text-sm font-semibold text-xr-text">{t.title}</p>
                      <p className="text-xs text-xr-dim">
                        {t.artist}
                        {t.features ? ` · feat. ${t.features}` : ""}
                      </p>
                      <audio controls preload="none" className="mt-2 w-full">
                        <source src={t.src} type={t.type} />
                        Your browser does not support the audio element.
                      </audio>
                    </li>
                  ))}
                </ul>
              ) : cat.id === "nfts" ? (
                <>
                  <ul className="mt-3 space-y-1.5">
                    {nftCollections.map((c) => (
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
              ) : single ? (
                <div className="mt-3">
                  <ExternalLink href={single.url} className="text-sm font-semibold">
                    {single.cta} {single.label}
                  </ExternalLink>
                  <p className="mt-2 text-xs text-xr-dim">{single.note}</p>
                </div>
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
