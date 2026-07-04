import type { Metadata } from "next";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  ecosystem,
  ecosystemCategoryOrder,
  ecosystemNote,
} from "@/content/ecosystem";

export const metadata: Metadata = {
  title: "Ecosystem",
  description:
    "The XRPMan build universe — market terminals, wallets, intelligence, creative IP, and games, each with an exact status.",
};

export default function EcosystemPage() {
  return (
    <Section
      eyebrow="Ecosystem"
      title="The XRPMan build universe"
      lead={ecosystemNote}
    >
      <div className="mb-10">
        <MediaSlot id="IMG-ECO-010" />
      </div>

      <div className="space-y-10">
        {ecosystemCategoryOrder.map((category) => {
          const entries = ecosystem.filter((e) => e.category === category);
          if (entries.length === 0) return null;
          return (
            <div key={category}>
              <h2 className="hud-label mb-4">{category}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {entries.map((entry) => (
                  <Card key={entry.id} hud>
                    <h3 className="text-base font-bold text-xr-text">{entry.name}</h3>
                    <div className="mt-2">
                      <StatusBadge status={entry.status} verified={entry.statusVerified} />
                    </div>
                    <p className="mt-3 text-sm text-xr-mist">{entry.summary}</p>
                    {entry.url && (
                      <div className="mt-4">
                        <ExternalLink href={entry.url} className="text-sm font-semibold">
                          Open {entry.name}
                        </ExternalLink>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
