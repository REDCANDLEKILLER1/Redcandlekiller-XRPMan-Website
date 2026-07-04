// ─────────────────────────────────────────────────────────────
// Status taxonomy — LOCKED. Every project or feature must carry
// exactly one of these states. Never collapse them into generic
// "available" language.
// ─────────────────────────────────────────────────────────────

export const PROJECT_STATUSES = [
  "LIVE",
  "BETA",
  "TESTNET",
  "ACTIVE BUILD",
  "EXPERIMENT",
  "FUTURE OPTION",
  "ARCHIVED",
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export function isProjectStatus(value: string): value is ProjectStatus {
  return (PROJECT_STATUSES as readonly string[]).includes(value);
}

/** Tailwind classes per status — consumed by the StatusBadge primitive. */
export const statusStyles: Record<
  ProjectStatus,
  { text: string; border: string; dot: string }
> = {
  LIVE: {
    text: "text-status-live",
    border: "border-status-live/40",
    dot: "bg-status-live",
  },
  BETA: {
    text: "text-status-beta",
    border: "border-status-beta/40",
    dot: "bg-status-beta",
  },
  TESTNET: {
    text: "text-status-testnet",
    border: "border-status-testnet/40",
    dot: "bg-status-testnet",
  },
  "ACTIVE BUILD": {
    text: "text-status-build",
    border: "border-status-build/40",
    dot: "bg-status-build",
  },
  EXPERIMENT: {
    text: "text-status-experiment",
    border: "border-status-experiment/40",
    dot: "bg-status-experiment",
  },
  "FUTURE OPTION": {
    text: "text-status-future",
    border: "border-status-future/40",
    dot: "bg-status-future",
  },
  ARCHIVED: {
    text: "text-status-archived",
    border: "border-status-archived/40",
    dot: "bg-status-archived",
  },
};
