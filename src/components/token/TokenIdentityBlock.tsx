import { TokenIdentifier } from "@/components/ui/TokenIdentifier";
import {
  TOKEN_BRAND,
  TOKEN_CURRENCY_HEX,
  TOKEN_ISSUER,
  TOKEN_LEDGER,
  TOKEN_TICKER,
} from "@/content/token";

/**
 * Verified token identity strip — the single reusable presentation of
 * the locked identifiers. Used on the homepage, /token, and
 * /transparency so the values render from one source of truth.
 */
export function TokenIdentityBlock() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <div>
          <p className="hud-label">Brand</p>
          <p className="text-lg font-bold text-xr-text">{TOKEN_BRAND}</p>
        </div>
        <div>
          <p className="hud-label">Ticker</p>
          <p className="text-lg font-bold text-xr-green">{TOKEN_TICKER}</p>
        </div>
        <div>
          <p className="hud-label">Ledger</p>
          <p className="text-lg font-bold text-xr-text">{TOKEN_LEDGER}</p>
        </div>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <TokenIdentifier
          label="Issuer address"
          value={TOKEN_ISSUER}
          copyLabel="Copy issuer address"
        />
        <TokenIdentifier
          label="Currency hex"
          value={TOKEN_CURRENCY_HEX}
          copyLabel="Copy currency hex"
        />
      </div>
      <p className="text-xs text-xr-dim">
        Always verify both values exactly before setting a trustline.
        Impersonation tokens exist — the issuer address and currency hex
        together are the only proof of identity.
      </p>
    </div>
  );
}
