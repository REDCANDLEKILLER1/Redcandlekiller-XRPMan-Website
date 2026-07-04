import type { Metadata } from "next";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Card } from "@/components/ui/Card";
import { MaturityLabel } from "@/components/ui/MaturityLabel";
import { publicField, publicOnly } from "@/content/provenance";
import { whitepaper } from "@/content/whitepaper";

export const metadata: Metadata = {
  title: "Whitepaper",
  description: `${whitepaper.title} — ${whitepaper.subtitle}`,
};

export default function WhitepaperPage() {
  return (
    <div className="container-site py-14 sm:py-20">
      {/* Document header */}
      <header className="max-w-3xl">
        <p className="hud-label mb-3">Whitepaper</p>
        <h1 className="text-3xl font-black tracking-tight text-xr-text sm:text-4xl">
          {whitepaper.title}
        </h1>
        <p className="mt-3 text-base text-xr-mist">{whitepaper.subtitle}</p>
        <dl className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-xr-dim">
          <div className="flex items-center gap-2">
            <dt className="sr-only">Version</dt>
            <dd>
              <span className="rounded-badge border border-xr-green/40 px-2 py-0.5 font-semibold uppercase tracking-wider text-xr-green">
                {whitepaper.version}
              </span>
            </dd>
            <dd className="uppercase tracking-wider">{whitepaper.status}</dd>
          </div>
          <div>
            <dt className="inline">Published: </dt>
            <dd className="inline">{whitepaper.publishedDate}</dd>
          </div>
          <div>
            <dt className="inline">Updated: </dt>
            <dd className="inline">{whitepaper.updatedDate}</dd>
          </div>
          <div>
            <dt className="inline">Facts as of: </dt>
            <dd className="inline">{whitepaper.currentStateCutoff}</dd>
          </div>
        </dl>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[16rem_1fr]">
        {/* Chapter navigation — sticky on desktop. */}
        <nav
          aria-label="Whitepaper chapters"
          className="no-print lg:sticky lg:top-24 lg:self-start"
        >
          <p className="hud-label mb-3">Chapters</p>
          <ol className="space-y-0.5 text-sm">
            {whitepaper.chapters.map((chapter) => (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  className="flex items-baseline gap-2 rounded-md px-2 py-1.5 text-xr-mist transition hover:bg-xr-raised hover:text-xr-green"
                >
                  <span className="font-mono text-[10px] text-xr-dim">
                    {String(chapter.number).padStart(2, "0")}
                  </span>
                  {chapter.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Chapters */}
        <div className="min-w-0 space-y-8">
          <MediaSlot id="IMG-WP-001" />
          {whitepaper.chapters.map((chapter) => {
            // Only sections + summary cleared for public render (provenance).
            const sections = publicOnly(chapter.sections);
            const summary = publicField(
              chapter.summarySourceStatus,
              chapter.summary,
            );
            return (
              <article
                key={chapter.id}
                id={chapter.id}
                className="print-block scroll-mt-24 border-t border-xr-line pt-8 first:border-t-0 first:pt-0"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs text-xr-dim">
                    {String(chapter.number).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl font-bold text-xr-text">{chapter.title}</h2>
                  {chapter.label && <MaturityLabel label={chapter.label} />}
                </div>
                {summary && (
                  <p className="mt-3 max-w-2xl break-words text-sm leading-relaxed text-xr-mist">
                    {summary}
                  </p>
                )}

                {sections.map((section) => (
                  <section key={section.id} id={section.id} className="mt-6 scroll-mt-24">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-base font-semibold text-xr-text">
                        {section.heading}
                      </h3>
                      {section.label && <MaturityLabel label={section.label} />}
                    </div>
                    {section.paragraphs.map((p, i) => (
                      <p key={i} className="mt-2 max-w-2xl break-words text-sm leading-relaxed text-xr-mist">
                        {p}
                      </p>
                    ))}
                  </section>
                ))}

                {sections.length === 0 && (
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-xr-dim">
                    Draft held pending fresh audit
                  </p>
                )}
              </article>
            );
          })}

          {/* Changelog */}
          <Card className="print-block">
            <h2 className="text-base font-bold text-xr-text">Changelog</h2>
            <ul className="mt-3 space-y-2">
              {whitepaper.changelog.map((entry) => (
                <li key={entry.version} className="text-sm">
                  <span className="font-mono text-xs text-xr-green">
                    {entry.version}
                  </span>
                  <span className="ml-2 font-mono text-xs text-xr-dim">
                    {entry.date}
                  </span>
                  <p className="mt-1 text-xr-mist">{entry.notes}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
