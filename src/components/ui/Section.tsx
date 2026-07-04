import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  /** Small mono HUD label above the title, e.g. "01 · Token". */
  eyebrow?: string;
  title?: string;
  lead?: string;
  children?: ReactNode;
  className?: string;
}

/** Standard page section: consistent spacing, eyebrow, heading, lead. */
export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`py-14 sm:py-20 ${className}`}>
      <div className="container-site">
        {(eyebrow || title || lead) && (
          <header className="mb-8 max-w-3xl">
            {eyebrow && <p className="hud-label mb-3">{eyebrow}</p>}
            {title && (
              <h2 className="text-2xl font-bold tracking-tight text-xr-text sm:text-3xl">
                {title}
              </h2>
            )}
            {lead && <p className="mt-3 text-base text-xr-mist">{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
