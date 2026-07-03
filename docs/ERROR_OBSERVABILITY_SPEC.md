# XRPMan Website — Error Logging, Settings, and Clickable Toast Spec

Status: required product behavior

## Goal

Errors must help the owner and builder diagnose failures quickly. Every meaningful client-side error should be visible in a non-blocking toast and recorded in a user-accessible diagnostics log under Settings.

## Required UX

### Clickable error toast

On a handled client-side failure:
- show a toast immediately
- severity styles: info, warning, error, critical
- short human-readable summary
- timestamp
- stable error code
- toast is clickable
- clicking opens the matching error detail entry in Settings -> Diagnostics
- provide Copy Error action
- never expose secrets, auth tokens, seeds, private keys, raw environment variables, or sensitive headers

Example toast:

`Market data unavailable · XRPMAN-MARKET-001 · View details`

### Settings diagnostics page

Route: `/settings`
Section: `Diagnostics`

Required capabilities:
- chronological error list
- newest first
- filters by severity, source, code, route, date
- full detail drawer/modal
- copy single error report
- copy all filtered reports
- download sanitized JSON log
- clear local logs with confirmation
- show application version / commit SHA when available
- show browser and platform summary
- show current route
- show online/offline state
- show last successful data refresh where applicable

## Error record schema

```ts
export type AppErrorRecord = {
  id: string;
  code: string;
  severity: 'info' | 'warning' | 'error' | 'critical';
  timestamp: string;
  message: string;
  userMessage: string;
  source: string;
  route?: string;
  operation?: string;
  status?: number;
  retryable?: boolean;
  details?: Record<string, unknown>;
  stack?: string;
  appVersion?: string;
  commitSha?: string;
  userAgent?: string;
  online?: boolean;
};
```

## Storage

Initial implementation:
- sanitized local persistence only
- IndexedDB preferred
- localStorage acceptable only for a small bounded MVP
- maximum retained entries: 250 by default
- ring-buffer behavior after limit

Future remote telemetry must be opt-in or explicitly disclosed and must not be silently added.

## Error code namespaces

- `XRPMAN-NAV-*`
- `XRPMAN-MEDIA-*`
- `XRPMAN-MARKET-*`
- `XRPMAN-TOKEN-*`
- `XRPMAN-API-*`
- `XRPMAN-NET-*`
- `XRPMAN-SETTINGS-*`
- `XRPMAN-ASSET-*`
- `XRPMAN-WHITEPAPER-*`
- `XRPMAN-UNKNOWN-*`

## Required helper surface

Suggested API:

```ts
reportAppError({
  code,
  severity,
  error,
  userMessage,
  source,
  operation,
  retryable,
  details,
});
```

The helper should:
1. sanitize
2. normalize
3. persist
4. emit to diagnostics store
5. trigger clickable toast

## Sanitization rules

Redact keys or values matching:
- token
- authorization
- cookie
- secret
- password
- api key
- seed
- mnemonic
- private key
- bearer

Also redact likely XRPL secret formats and long credential-like values.

## Boundary handling

Implement:
- global React error boundary
- route-level error boundaries where useful
- unhandled promise rejection capture
- window error capture
- fetch wrapper normalization for project-owned requests
- image load failure reporting only when the asset is important; avoid log spam

## Noise control

Do not create a toast storm.
- deduplicate same code + operation inside a short window
- aggregate repeats
- show repeat count
- background retries may log silently after first toast

## Acceptance criteria

- A forced test error creates one toast.
- Toast click opens exact matching diagnostic record.
- Record survives page refresh.
- Copy report produces sanitized text.
- Clear logs works only after confirmation.
- No secret-like fixture appears in copied/exported logs.
- Repeated identical failures are deduplicated.
- Settings page shows app version and commit SHA where available.
