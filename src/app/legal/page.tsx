import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Legal",
  description:
    "Legal information for the XRPMan website — disclaimer, privacy, terms, and third-party link policy.",
};

export default function LegalPage() {
  return (
    <Section
      eyebrow="Legal"
      title="Legal"
      lead="The baseline legal position for this website: informational only, not financial advice, and clearly separated from third-party platforms."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-bold text-xr-text">Disclaimer</h2>
          <p className="mt-2 text-sm text-xr-mist">
            XRPMan content is for informational purposes only. Nothing on this
            site is financial, legal, or tax advice. No guarantee of value,
            returns, or outcomes is made or implied.
          </p>
        </Card>
        <Card>
          <h2 className="text-base font-bold text-xr-text">Privacy</h2>
          <p className="mt-2 text-sm text-xr-mist">
            The site keeps diagnostics logs locally in your browser only. No
            error data is transmitted to a server, and the site does not sell
            or share personal information.
          </p>
        </Card>
        <Card>
          <h2 className="text-base font-bold text-xr-text">Terms</h2>
          <p className="mt-2 text-sm text-xr-mist">
            Use of this website does not create any relationship, obligation,
            or entitlement. The site is provided as-is, without warranties of
            any kind.
          </p>
        </Card>
        <Card>
          <h2 className="text-base font-bold text-xr-text">Third-party links</h2>
          <p className="mt-2 text-sm text-xr-mist">
            External links are provided for convenience. Third-party platforms
            are not operated by XRPMan and carry their own risks and terms.
          </p>
        </Card>
      </div>
    </Section>
  );
}
