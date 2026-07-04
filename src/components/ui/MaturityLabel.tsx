import type { WhitepaperLabel } from "@/content/whitepaper";

const styles: Record<WhitepaperLabel, string> = {
  CURRENT: "border-xr-green/40 text-xr-green",
  "IN BUILD": "border-status-build/40 text-status-build",
  "FUTURE DIRECTION": "border-status-future/40 text-status-future",
};

/** CURRENT / IN BUILD / FUTURE DIRECTION badge, shared by the
 * whitepaper and transparency page so the wording stays consistent. */
export function MaturityLabel({ label }: { label: WhitepaperLabel }) {
  return (
    <span
      className={`inline-flex rounded-badge border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${styles[label]}`}
    >
      {label}
    </span>
  );
}
