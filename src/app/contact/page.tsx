import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact XRPMan / RedCandleKiller — email, X, and Telegram for business, media, and technical collaboration.",
};

const EMAIL = "Redcandlekiller@gmail.com";

const socials = [
  {
    id: "x",
    name: "X",
    summary: "Follow and message on X.",
    handle: "@redcandlekiller",
    url: "https://x.com/redcandlekiller",
  },
  {
    id: "telegram",
    name: "Telegram",
    summary: "Message directly on Telegram.",
    handle: "@redcandlekiller",
    url: "https://t.me/redcandlekiller",
  },
];

const contactLanes = [
  {
    id: "business",
    name: "Business",
    summary: "Partnership and business inquiries.",
  },
  {
    id: "media",
    name: "Media",
    summary: "Press, interviews, and media requests.",
  },
  {
    id: "technical",
    name: "Technical collaboration",
    summary: "Builders and technical collaborators.",
  },
  {
    id: "community",
    name: "Community",
    summary: "General community questions — see the Community page.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Section
        eyebrow="Contact"
        title="Get in touch"
        lead="Reach XRPMan / RedCandleKiller directly. Always confirm you're contacting the official handles — impersonators exist."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <Card hud>
            <h2 className="text-base font-bold text-xr-text">Email</h2>
            <p className="mt-2 text-sm text-xr-mist">
              General, business, media, and technical inquiries.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-4 inline-block break-all text-sm font-semibold text-xr-green underline-offset-4 hover:underline"
            >
              {EMAIL}
            </a>
          </Card>
          {socials.map((s) => (
            <Card key={s.id} hud>
              <h2 className="text-base font-bold text-xr-text">{s.name}</h2>
              <p className="mt-2 text-sm text-xr-mist">{s.summary}</p>
              <div className="mt-4 flex flex-wrap items-baseline gap-x-2">
                <ExternalLink href={s.url} className="text-sm font-semibold">
                  Open {s.name}
                </ExternalLink>
                <span className="font-mono text-[10px] uppercase tracking-wider text-xr-dim">
                  {s.handle}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="What to reach out about"
        title="Where to point your message"
        className="border-t border-xr-line"
      >
        <p className="mb-4 max-w-2xl text-sm text-xr-mist">
          All inquiries go to the email above — just note which applies.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {contactLanes.map((lane) => (
            <Card key={lane.id}>
              <h2 className="text-base font-bold text-xr-text">{lane.name}</h2>
              <p className="mt-2 text-sm text-xr-mist">{lane.summary}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
