import type { Metadata } from "next";
import { MediaSlot } from "@/components/media/MediaSlot";
import { TokenIdentityBlock } from "@/components/token/TokenIdentityBlock";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import {
  PENDING_VERIFICATION_LABEL,
  tokenExplainers,
  tokenFacts,
} from "@/content/token";

export const metadata: Metadata = {
  title: "Token",
  description:
    "Verified $XRPMAN token identity on the XRP Ledger — issuer address, currency hex, trustline guidance, and anti-impersonation warnings.",
};

export default function TokenPage() {
  return (
    <>
      <Section
        eyebrow="Token"
        title="Verified $XRPMAN token information"
        lead="Every fact here is either locked identity data or clearly marked as pending verification. Nothing is estimated."
      >
        <TokenIdentityBlock />
      </Section>

      <Section
        eyebrow="How to read it"
        title="What these identifiers mean"
        className="border-t border-xr-line"
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <h2 className="text-base font-bold text-xr-text">Issuer address</h2>
            <p className="mt-2 text-sm text-xr-mist">{tokenExplainers.issuer}</p>
          </Card>
          <Card>
            <h2 className="text-base font-bold text-xr-text">Currency hex</h2>
            <p className="mt-2 text-sm text-xr-mist">{tokenExplainers.currencyHex}</p>
          </Card>
          <Card>
            <h2 className="text-base font-bold text-xr-text">Trustlines</h2>
            <p className="mt-2 text-sm text-xr-mist">{tokenExplainers.trustline}</p>
          </Card>
          <Card>
            <h2 className="text-base font-bold text-xr-text">First-party vs third-party</h2>
            <p className="mt-2 text-sm text-xr-mist">{tokenExplainers.firstParty}</p>
          </Card>
        </div>
      </Section>

      <Section
        eyebrow="Token facts"
        title="Dynamic token data"
        lead="Supply, holders, trustlines, liquidity, and market cap are published only when live-fetched from a verified source or date-stamped."
        className="border-t border-xr-line"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Object.values(tokenFacts).map((fact) => (
            <Card key={fact.label}>
              <p className="hud-label">{fact.label}</p>
              {fact.value && fact.verified ? (
                <p className="mt-2 text-lg font-bold text-xr-text">{fact.value}</p>
              ) : fact.value ? (
                <p className="mt-2 text-lg font-bold text-xr-text">
                  {fact.value}
                  <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-severity-warning">
                    {PENDING_VERIFICATION_LABEL}
                  </span>
                </p>
              ) : (
                <p className="mt-2 font-mono text-sm uppercase tracking-wider text-xr-dim">
                  {PENDING_VERIFICATION_LABEL}
                </p>
              )}
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Anti-impersonation"
        title="Verify before you trust"
        className="border-t border-xr-line"
      >
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4 text-sm text-xr-mist">
            <p>{tokenExplainers.antiImpersonation}</p>
            <p className="rounded-card border border-severity-warning/30 bg-severity-warning/5 p-4 text-xr-text">
              {tokenExplainers.risk}
            </p>
          </div>
          <MediaSlot id="IMG-TOKEN-007" />
        </div>
      </Section>
    </>
  );
}
