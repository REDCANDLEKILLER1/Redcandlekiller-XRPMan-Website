import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { communityChannels, communityNote } from "@/content/community";

export const metadata: Metadata = {
  title: "Community",
  description:
    "The XRPMan community — X, Telegram, and recurring shows. Official links published after verification.",
};

export default function CommunityPage() {
  return (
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
            <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-xr-dim">
              Official link pending verification
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
