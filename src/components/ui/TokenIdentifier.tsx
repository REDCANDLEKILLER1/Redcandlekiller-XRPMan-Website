import { CopyButton } from "./CopyButton";

interface TokenIdentifierProps {
  label: string;
  value: string;
  copyLabel: string;
}

/**
 * Long XRPL identifier presentation: mono, wraps anywhere on narrow
 * screens, always paired with a copy button. Never truncate the value.
 */
export function TokenIdentifier({
  label,
  value,
  copyLabel,
}: TokenIdentifierProps) {
  return (
    <div className="panel-raised flex flex-col gap-2 p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="hud-label">{label}</span>
        <CopyButton value={value} label={copyLabel} />
      </div>
      <code className="identifier text-sm text-xr-green sm:text-base">
        {value}
      </code>
    </div>
  );
}
