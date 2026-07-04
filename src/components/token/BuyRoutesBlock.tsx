import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import {
  buyRouteClarifications,
  buyRouteNotes,
  buyRoutes,
} from "@/content/buyRoutes";

/** First-party vs third-party buy routes — labeling is non-negotiable. */
export function BuyRoutesBlock() {
  const firstParty = buyRoutes.filter((r) => r.party === "FIRST_PARTY");
  const thirdParty = buyRoutes.filter((r) => r.party === "THIRD_PARTY");

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-xr-green">
          First-party routes
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          {firstParty.map((route) => (
            <Card key={route.id} hud>
              <div className="flex items-start justify-between gap-3">
                <p className="font-mono text-base font-bold text-xr-text">
                  {route.name}
                </p>
                <span className="rounded-badge border border-xr-green/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-xr-green">
                  First-party
                </span>
              </div>
              <p className="mt-2 text-sm text-xr-mist">{route.description}</p>
              <div className="mt-4">
                <ExternalLink href={route.url} className="text-sm font-semibold">
                  Open {route.name}
                </ExternalLink>
              </div>
            </Card>
          ))}
        </div>
        <p className="mt-3 text-xs text-xr-dim">{buyRouteNotes.firstParty}</p>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-xr-mist">
          Third-party routes
        </h3>
        {thirdParty.length === 0 ? (
          <Card className="border-dashed">
            <p className="text-sm text-xr-mist">{buyRouteNotes.thirdParty}</p>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {thirdParty.map((route) => (
              <Card key={route.id}>
                <div className="flex items-start justify-between gap-3">
                  <p className="font-mono text-base font-bold text-xr-text">
                    {route.name}
                  </p>
                  <span className="rounded-badge border border-xr-steel px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-xr-mist">
                    Third-party
                  </span>
                </div>
                <p className="mt-2 text-sm text-xr-mist">{route.description}</p>
                <div className="mt-4">
                  <ExternalLink href={route.url} className="text-sm font-semibold">
                    Open {route.name}
                  </ExternalLink>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {buyRouteClarifications.map((note) => (
        <p
          key={note}
          className="rounded-card border border-severity-warning/30 bg-severity-warning/5 p-3 text-xs text-xr-text"
        >
          {note}
        </p>
      ))}

      <p className="text-xs text-xr-dim">{buyRouteNotes.verifyIdentity}</p>
    </div>
  );
}
