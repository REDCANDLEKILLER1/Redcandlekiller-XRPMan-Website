import type { Metadata } from "next";
import { MediaSlot } from "@/components/media/MediaSlot";
import { TokenIdentityBlock } from "@/components/token/TokenIdentityBlock";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { buyRoutes } from "@/content/buyRoutes";

export const metadata: Metadata = {
  title: "Transparency",
  description:
    "XRPMan transparency — verified token identity, official links, first-party vs third-party services, and risk disclosures.",
};

export default function TransparencyPage() {
  return (
    <>
      <Section
        eyebrow="Transparency"
        title="Token identity and verification"
        lead="This page is the canonical verification reference. If a link or claim is not listed here, treat it as unofficial."
      >
        <TokenIdentityBlock />
      </Section>

      <Section
        eyebrow="Official services"
        title="Known first-party services"
        lead="Only these services are operated by the XRPMan ecosystem. Everything else is third-party."
        className="border-t border-xr-line"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {buyRoutes
            .filter((r) => r.party === "FIRST_PARTY")
            .map((r) => (
              <Card key={r.id}>
                <p className="font-mono text-base font-bold text-xr-text">{r.name}</p>
                <p className="mt-2 text-sm text-xr-mist">{r.description}</p>
              </Card>
            ))}
        </div>
        <p className="mt-4 text-xs text-xr-dim">
          Official community links (X, Telegram) are pending owner
          confirmation and will be published here once verified.
        </p>
      </Section>

      <Section
        eyebrow="Risk & scams"
        title="Disclosures and impersonation guidance"
        className="border-t border-xr-line"
      >
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <ul className="space-y-3 text-sm text-xr-mist">
            <li className="flex gap-3">
              <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-severity-warning" />
              Digital assets are volatile and can lose value. Nothing here is
              financial advice.
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-severity-warning" />
              Wallet and supply disclosures will be published only after
              verification — never estimated.
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-severity-warning" />
              Anyone can copy a token name. Always confirm the exact issuer
              address and currency hex before setting a trustline.
            </li>
            <li className="flex gap-3">
              <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-severity-warning" />
              XRPMan will never DM you asking for seeds, private keys, or
              payments.
            </li>
          </ul>
          <MediaSlot id="IMG-HOME-009" />
        </div>
      </Section>
    </>
  );
}
