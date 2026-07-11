import type { Metadata } from "next";
import { TokenIdentityBlock } from "@/components/token/TokenIdentityBlock";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { MaturityLabel } from "@/components/ui/MaturityLabel";
import { Section } from "@/components/ui/Section";
import {
  domainClarifications,
  dynamicStatDisclosures,
  officialDomains,
  scamWarnings,
  softwareStatusDisclosure,
} from "@/content/transparency";

export const metadata: Metadata = {
  title: "Transparency",
  description:
    "XRPMan transparency — verified token identity, official domains, first-party vs third-party services, scam warnings, and disclosure of what is current, in build, or future direction.",
};

export default function TransparencyPage() {
  return (
    <>
      <Section
        eyebrow="Transparency"
        title="What is verified, and what is pending"
        lead="This page is the canonical verification reference. If a link or claim is not listed here, treat it as unofficial. Everything is labeled current, in build, or future direction."
      >
        <div className="flex flex-wrap gap-2">
          <MaturityLabel label="CURRENT" />
          <MaturityLabel label="IN BUILD" />
          <MaturityLabel label="FUTURE DIRECTION" />
        </div>
      </Section>

      <Section
        eyebrow="Token identity"
        title="Official token identity"
        className="border-t border-xr-line"
      >
        <TokenIdentityBlock />
      </Section>

      <Section
        eyebrow="Official services"
        title="Official domains & first-party services"
        lead="Only these domains are operated by the XRPMan ecosystem. Everything else is third-party."
        className="border-t border-xr-line"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {officialDomains.map((d) => (
            <Card key={d.name}>
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-base font-bold text-xr-text">{d.name}</p>
                <MaturityLabel label="IN BUILD" />
              </div>
              <p className="mt-2 text-sm text-xr-mist">{d.role}</p>
              <div className="mt-4">
                <ExternalLink href={d.url} className="text-sm font-semibold">
                  Open {d.name}
                </ExternalLink>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-4 space-y-3">
          {domainClarifications.map((c) => (
            <div
              key={c.title}
              className="rounded-card border border-severity-warning/30 bg-severity-warning/5 p-4"
            >
              <p className="text-sm font-semibold text-xr-text">{c.title}</p>
              <p className="mt-1 text-sm text-xr-mist">{c.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-xr-dim">
          The official community links (X and Telegram) are published on the
          community page. Always confirm you are in an official channel before
          trusting a link or a DM.
        </p>
      </Section>

      <Section
        eyebrow="Scams & impersonation"
        title="Stay safe"
        className="border-t border-xr-line"
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {scamWarnings.map((w) => (
            <Card key={w.title}>
              <h3 className="text-sm font-bold text-xr-text">{w.title}</h3>
              <p className="mt-2 text-sm text-xr-mist">{w.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Disclosures"
        title="Data, wallet & software status"
        className="border-t border-xr-line"
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {dynamicStatDisclosures.map((d) => (
            <Card key={d.title}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-xr-text">{d.title}</h3>
                <MaturityLabel label="FUTURE DIRECTION" />
              </div>
              <p className="mt-2 text-sm text-xr-mist">{d.body}</p>
            </Card>
          ))}
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-xr-text">
                {softwareStatusDisclosure.title}
              </h3>
              <MaturityLabel label="CURRENT" />
            </div>
            <p className="mt-2 text-sm text-xr-mist">
              {softwareStatusDisclosure.body}
            </p>
          </Card>
        </div>
      </Section>
    </>
  );
}
