import Image from "next/image";
import Link from "next/link";
import { MediaSlot } from "@/components/media/MediaSlot";
import { BuyRoutesBlock } from "@/components/token/BuyRoutesBlock";
import { TokenIdentityBlock } from "@/components/token/TokenIdentityBlock";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { apps } from "@/content/apps";
import { communityChannels, communityNote } from "@/content/community";
import { ecosystem, ecosystemNote } from "@/content/ecosystem";
import { storyIntro } from "@/content/history";
import { publicField } from "@/content/provenance";
import { mediaCategories } from "@/content/media";
import { site } from "@/content/site";
import { whitepaper } from "@/content/whitepaper";

// Homepage — locked 11-section order:
// hero → token identity → buy → story → ecosystem → apps → media →
// transparency → whitepaper CTA → community → footer (global).
export default function HomePage() {
  return (
    <>
      {/* 1 — Cinematic branded hero (artwork carries the identity) */}
      <section className="relative overflow-hidden border-b border-xr-line">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-hud-grid bg-grid" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-green-fade" />
        {/* The hero artwork carries the XRPMAN / RedCandleKiller branding;
            this heading keeps the page accessible and indexable. */}
        <h1 className="sr-only">
          {site.name} — {site.tagline} {site.name} by {site.creator}, a
          builder-led ecosystem on the XRP Ledger.
        </h1>
        <Image
          src="/assets/images/IMG-HOME-HERO__xrpman-redcandlekiller__1717x916.webp"
          alt="XRPMan, a neon-green armored hero, stands over a black XRP Ledger city beneath large XRPMAN and RedCandleKiller lettering and a glowing XRP Ledger coin."
          width={1717}
          height={916}
          priority
          sizes="100vw"
          className="relative w-full h-auto"
        />
        <div className="container-site relative py-8 sm:py-10">
          <p className="hud-label mb-4">Official site · XRP Ledger</p>
          <p className="max-w-2xl text-base text-xr-mist">{site.mission}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={site.primaryCta.href} className="btn-primary">
              {site.primaryCta.label}
            </Link>
            <Link href={site.secondaryCta.href} className="btn-secondary">
              {site.secondaryCta.label}
            </Link>
          </div>
        </div>
      </section>

      {/* 2 — Verified token identity */}
      <Section
        id="token-identity"
        eyebrow="02 · Verified identity"
        title="One token. One issuer. Verify everything."
        lead="These identifiers are the only proof of the real $XRPMAN — published from a single source of truth."
      >
        <TokenIdentityBlock />
        <div className="mt-6">
          <Link href="/token" className="btn-secondary">
            Full token details
          </Link>
        </div>
      </Section>

      {/* 3 — Buy routes */}
      <Section
        id="buy"
        eyebrow="03 · Buy routes"
        title="Where to trade $XRPMAN"
        lead="First-party terminals come first. Third-party routes are listed only after verification."
        className="border-t border-xr-line"
      >
        <BuyRoutesBlock />
      </Section>

      {/* 4 — Builder story */}
      <Section
        id="story"
        eyebrow="04 · Builder story"
        title={storyIntro.title}
        className="border-t border-xr-line"
      >
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            {publicField(storyIntro.sourceStatus, storyIntro.lead) && (
              <p className="max-w-xl text-base leading-relaxed text-xr-mist">
                {storyIntro.lead}
              </p>
            )}
            <div className="mt-6">
              <Link href="/story" className="btn-secondary">
                Read the full story
              </Link>
            </div>
          </div>
          <MediaSlot id="IMG-HOME-005" />
        </div>
      </Section>

      {/* 5 — Ecosystem map */}
      <Section
        id="ecosystem"
        eyebrow="05 · Ecosystem"
        title="One builder. One expanding universe."
        lead={ecosystemNote}
        className="border-t border-xr-line"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ecosystem.slice(0, 6).map((entry) => (
            <Card key={entry.id}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-xr-text">{entry.name}</h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-xr-dim">
                  {entry.category}
                </span>
              </div>
              <div className="mt-2">
                <StatusBadge status={entry.status} verified={entry.statusVerified} />
              </div>
              <p className="mt-3 text-sm text-xr-mist">{entry.summary}</p>
            </Card>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/ecosystem" className="btn-secondary">
            Explore the full ecosystem
          </Link>
        </div>
      </Section>

      {/* 6 — Live apps */}
      <Section
        id="apps"
        eyebrow="06 · Apps"
        title="Product directory"
        lead="Exact deployment states and links appear as they are verified — no app is called live until it is."
        className="border-t border-xr-line"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => (
            <Card key={app.id}>
              <h3 className="text-sm font-bold text-xr-text">{app.name}</h3>
              <div className="mt-2">
                <StatusBadge status={app.status} verified={app.statusVerified} />
              </div>
              <p className="mt-3 text-xs text-xr-mist">{app.summary}</p>
            </Card>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/apps" className="btn-secondary">
            Open the apps directory
          </Link>
        </div>
      </Section>

      {/* 7 — Media / creative universe */}
      <Section
        id="media"
        eyebrow="07 · Creative universe"
        title="Comics. Music. NFTs. Videos."
        lead="The XRPMan creative universe is part of the identity, not a side project."
        className="border-t border-xr-line"
      >
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {mediaCategories.map((cat) => (
              <div key={cat.id} className="panel-raised p-4">
                <p className="text-sm font-semibold text-xr-text">{cat.name}</p>
                <p className="mt-1 text-xs text-xr-dim">{cat.summary}</p>
              </div>
            ))}
          </div>
          <MediaSlot id="IMG-HOME-008" />
        </div>
        <div className="mt-6">
          <Link href="/media" className="btn-secondary">
            Enter the media universe
          </Link>
        </div>
      </Section>

      {/* 8 — Transparency */}
      <Section
        id="transparency"
        eyebrow="08 · Transparency"
        title="Verified facts only"
        lead="Token identity, official links, first-party vs third-party labeling, and risk disclosures — anything unverified stays clearly marked as pending."
        className="border-t border-xr-line"
      >
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <ul className="space-y-3 text-sm text-xr-mist">
            {[
              "Exact issuer and currency hex from one source of truth",
              "No invented market stats, holder counts, or supply figures",
              "First-party and third-party services visibly distinct",
              "Scam and impersonation guidance",
            ].map((line) => (
              <li key={line} className="flex gap-3">
                <span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-xr-green" />
                {line}
              </li>
            ))}
          </ul>
          <MediaSlot id="IMG-HOME-009" />
        </div>
        <div className="mt-6">
          <Link href="/transparency" className="btn-secondary">
            Open transparency
          </Link>
        </div>
      </Section>

      {/* 9 — Whitepaper CTA */}
      <Section
        id="whitepaper"
        eyebrow="09 · Whitepaper"
        title={whitepaper.title}
        lead={whitepaper.subtitle}
        className="border-t border-xr-line"
      >
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/whitepaper" className="btn-primary">
            Read the whitepaper
          </Link>
          <span className="font-mono text-xs uppercase tracking-wider text-xr-dim">
            {whitepaper.version} · {whitepaper.status}
          </span>
        </div>
      </Section>

      {/* 10 — Community */}
      <Section
        id="community"
        eyebrow="10 · Community"
        title="Built with the community"
        lead={communityNote}
        className="border-t border-xr-line"
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {communityChannels.map((channel) => (
            <Card key={channel.id}>
              <h3 className="text-sm font-bold text-xr-text">{channel.name}</h3>
              <p className="mt-2 text-xs text-xr-mist">{channel.summary}</p>
              {channel.url ? (
                <div className="mt-3">
                  <ExternalLink href={channel.url} className="text-xs font-semibold">
                    {channel.name === "Telegram" ? "Join on Telegram" : `Open ${channel.name}`}
                  </ExternalLink>
                </div>
              ) : (
                <p className="mt-3 font-mono text-[10px] uppercase tracking-wider text-xr-dim">
                  Link pending verification
                </p>
              )}
            </Card>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/community" className="btn-secondary">
            Join the community
          </Link>
        </div>
      </Section>
    </>
  );
}
