import { statusStyles, type ProjectStatus } from "@/lib/status";

interface StatusBadgeProps {
  status: ProjectStatus;
  /** Show the "pending verification" marker next to the badge. */
  verified?: boolean;
}

/** Locked status taxonomy badge. Wording must never be paraphrased. */
export function StatusBadge({ status, verified = true }: StatusBadgeProps) {
  const style = statusStyles[status];
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <span
        className={`inline-flex items-center gap-1.5 rounded-badge border px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${style.text} ${style.border}`}
      >
        <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
        {status}
      </span>
      {!verified && (
        <span className="font-mono text-[10px] uppercase tracking-wider text-xr-dim">
          unverified
        </span>
      )}
    </span>
  );
}
