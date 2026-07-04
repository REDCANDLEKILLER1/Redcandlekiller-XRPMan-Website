import type { Metadata } from "next";
import { MediaSlot } from "@/components/media/MediaSlot";
import { BuyRoutesBlock } from "@/components/token/BuyRoutesBlock";
import { TokenIdentityBlock } from "@/components/token/TokenIdentityBlock";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Buy",
  description:
    "Where to buy and trade $XRPMAN — first-party XRPL terminals dexrpl.xyz and xrpldex.xyz, with verified third-party routes to follow.",
};

export default function BuyPage() {
  return (
    <>
      <Section
        eyebrow="Buy"
        title="Buy $XRPMAN"
        lead="Two first-party terminals are the primary routes. Verify the token identity below before trading anywhere."
      >
        <div className="mb-8">
          <MediaSlot id="IMG-HOME-004" priority />
        </div>
        <BuyRoutesBlock />
      </Section>

      <Section
        eyebrow="Verify first"
        title="Confirm the token identity"
        className="border-t border-xr-line"
      >
        <TokenIdentityBlock />
      </Section>
    </>
  );
}
