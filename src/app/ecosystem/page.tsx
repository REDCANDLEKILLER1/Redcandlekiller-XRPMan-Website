import type { Metadata } from "next";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ecosystem, ecosystemNote } from "@/content/ecosystem";

export const metadata: Metadata = {
  title: "Ecosystem",
  description:
    "The XRPMan build universe — tools, wallets, intelligence systems, comics, music, and experiments, each with an exact status.",
};

export default function EcosystemPage() {
  return (
    <>
      <Section
        eyebrow="Ecosystem"
        title="The XRPMan build universe"
        lead={ecosystemNote}
      >
        <div className="mb-8">
          <MediaSlot id="IMG-ECO-010" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ecosystem.map((entry) => (
            <Card key={entry.id} hud>
              <h2 className="text-base font-bold text-xr-text">{entry.name}</h2>
              <div className="mt-2">
                <StatusBadge status={entry.status} verified={entry.statusVerified} />
              </div>
              <p className="mt-3 text-sm text-xr-mist">{entry.summary}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
