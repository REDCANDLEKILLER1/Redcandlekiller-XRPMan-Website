import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { apps, appsNote } from "@/content/apps";

export const metadata: Metadata = {
  title: "Apps",
  description:
    "The XRPMan product directory — apps, terminals, and tools with exact deployment statuses.",
};

export default function AppsPage() {
  return (
    <Section eyebrow="Apps" title="Product directory" lead={appsNote}>
      <div className="grid gap-4 sm:grid-cols-2">
        {apps.map((app) => (
          <Card key={app.id} hud>
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base font-bold text-xr-text">{app.name}</h2>
              <StatusBadge status={app.status} verified={app.statusVerified} />
            </div>
            <p className="mt-3 text-sm text-xr-mist">{app.summary}</p>
            {app.url && (
              <div className="mt-4">
                <ExternalLink href={app.url} className="text-sm font-semibold">
                  Open {app.name}
                </ExternalLink>
              </div>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
}
