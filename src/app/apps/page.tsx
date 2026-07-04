import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { apps, appsCategoryOrder, appsNote } from "@/content/apps";

export const metadata: Metadata = {
  title: "Apps",
  description:
    "The XRPMan product directory — terminals, wallets, intelligence, and media tools with exact deployment statuses.",
};

export default function AppsPage() {
  return (
    <Section eyebrow="Apps" title="Product directory" lead={appsNote}>
      <div className="space-y-10">
        {appsCategoryOrder.map((category) => {
          const entries = apps.filter((a) => a.category === category);
          if (entries.length === 0) return null;
          return (
            <div key={category}>
              <h2 className="hud-label mb-4">{category}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {entries.map((app) => (
                  <Card key={app.id} hud>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="text-base font-bold text-xr-text">{app.name}</h3>
                      {app.firstParty && (
                        <span className="rounded-badge border border-xr-green/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-xr-green">
                          First-party
                        </span>
                      )}
                    </div>
                    <div className="mt-2">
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
            </div>
          );
        })}
      </div>
    </Section>
  );
}
