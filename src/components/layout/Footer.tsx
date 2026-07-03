import Link from "next/link";
import { footerDisclaimer, nav, site, utilityNav, APP_VERSION } from "@/content/site";
import { TOKEN_CURRENCY_HEX, TOKEN_ISSUER, TOKEN_TICKER } from "@/content/token";

export function Footer() {
  return (
    <footer className="border-t border-xr-line bg-xr-black">
      <div className="container-site py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-base font-bold text-xr-text">{site.name}</p>
            <p className="mt-1 text-sm text-xr-mist">by {site.creator}</p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-xr-dim">
              {footerDisclaimer}
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-1 text-sm">
            {[...nav, ...utilityNav].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-1.5 text-xr-mist transition hover:text-xr-green"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="space-y-3">
            <p className="hud-label">Token verification</p>
            <dl className="space-y-2 text-xs">
              <div>
                <dt className="text-xr-dim">Ticker</dt>
                <dd className="font-mono text-xr-green">{TOKEN_TICKER}</dd>
              </div>
              <div>
                <dt className="text-xr-dim">Issuer</dt>
                <dd className="identifier text-xr-mist">{TOKEN_ISSUER}</dd>
              </div>
              <div>
                <dt className="text-xr-dim">Currency hex</dt>
                <dd className="identifier text-xr-mist">{TOKEN_CURRENCY_HEX}</dd>
              </div>
            </dl>
            <Link
              href="/transparency"
              className="inline-block text-xs text-xr-green underline-offset-4 hover:underline"
            >
              Full verification details →
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-xr-line pt-6 text-xs text-xr-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.creator} / {site.name}. All rights
            reserved.
          </p>
          <p className="font-mono">{APP_VERSION}</p>
        </div>
      </div>
    </footer>
  );
}
