import type { Metadata } from "next";
import { MediaSlot } from "@/components/media/MediaSlot";
import { TokenIdentityBlock } from "@/components/token/TokenIdentityBlock";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { PENDING_VERIFICATION_LABEL, tokenFacts } from "@/content/token";

export const metadata: Metadata = {
  title: "Token",
  description:
    "Verified $XRPMAN token identity on the XRP Ledger — issuer address, currency hex, and anti-impersonation guidance.",
};

export default function TokenPage() {
  return (
    <>
      <Section
        eyebrow="Token"
        title="Verified $XRPMAN token information"
        lead="Every fact on this page is either locked identity data or clearly marked as pending verification. Nothing is estimated."
      >
        <TokenIdentityBlock />
      </Section>

      <Section
        eyebrow="Token facts"
        title="Dynamic token data"
        lead="Supply, holders, trustlines, and liquidity are published only when live-fetched from a verified source or date-stamped."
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
            <p>
              Token names and tickers can be copied by anyone on the XRP
              Ledger. The issuer address and currency hex together are the only
              proof you are looking at the real $XRPMAN.
            </p>
            <p>
              Risk disclosure: digital assets are volatile and can lose value.
              Nothing on this site is financial advice.
            </p>
          </div>
          <MediaSlot id="IMG-TOKEN-007" />
        </div>
      </Section>
    </>
  );
}
