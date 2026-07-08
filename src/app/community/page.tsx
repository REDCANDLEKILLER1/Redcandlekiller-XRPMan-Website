import type { Metadata } from "next";
import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import {
  collaborations,
  collaborationsNote,
  communityChannels,
  communityNote,
  communityTouchpoints,
} from "@/content/community";

export const metadata: Metadata = {
  title: "Community",
  description:
    "The XRPMan community — X, Telegram, shows and spaces, and collaborators. Official links published after verification.",
};

export default function CommunityPage() {
  return (
    <>
      <Section
        eyebrow="Community"
        title="Built with the community"
        lead={communityNote}
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {communityChannels.map((channel) => (
            <Card key={channel.id} hud>
              <h2 className="text-base font-bold text-xr-text">{channel.name}</h2>
              <p className="mt-2 text-sm text-xr-mist">{channel.summary}</p>
              {channel.url ? (
                <div className="mt-4 flex flex-wrap items-baseline gap-x-2">
                  <ExternalLink href={channel.url} className="text-sm font-semibold">
                    {channel.name === "Telegram" ? "Join on Telegram" : `Open ${channel.name}`}
                  </ExternalLink>
                  {channel.handle && (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-xr-dim">
                      {channel.handle}
                    </span>
                  )}
                </div>
              ) : (
                <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-xr-dim">
                  Official link pending verification
                </p>
              )}
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Collaborations"
        title="Projects RedCandleKiller builds for"
        lead={collaborationsNote}
        className="border-t border-xr-line"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {collaborations.map((c) => (
            <Card key={c.id} hud>
              <div className="flex items-start gap-4">
                <Image
                  src={c.logo}
                  alt={`${c.name} logo`}
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-full"
                />
                <div>
                  <h2 className="text-base font-bold text-xr-text">{c.name}</h2>
                  <p className="mt-1 text-sm text-xr-mist">{c.description}</p>
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-2">
                    <ExternalLink href={c.url} className="text-sm font-semibold">
                      Visit {c.name}
                    </ExternalLink>
                    {c.handle && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-xr-dim">
                        {c.handle}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Participation"
        title="Collaborators & touchpoints"
        className="border-t border-xr-line"
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {communityTouchpoints.map((t) => (
            <Card key={t.title}>
              <h2 className="text-sm font-bold text-xr-text">{t.title}</h2>
              <p className="mt-2 text-sm text-xr-mist">{t.body}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
