import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact routes for XRPMan — business, media, and technical collaboration.",
};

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
    <Section
      eyebrow="Contact"
      title="Get in touch"
      lead="Official contact addresses are pending owner confirmation and will be published here once verified."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {contactLanes.map((lane) => (
          <Card key={lane.id}>
            <h2 className="text-base font-bold text-xr-text">{lane.name}</h2>
            <p className="mt-2 text-sm text-xr-mist">{lane.summary}</p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-xr-dim">
              Contact route pending verification
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
