// ─────────────────────────────────────────────────────────────
// Sanitizer — every error record passes through here before it
// is persisted, displayed, copied, or exported. Never expose
// secrets, tokens, auth headers, cookies, passwords, API keys,
// XRPL seeds, mnemonics, or private keys.
// ─────────────────────────────────────────────────────────────

export const REDACTED = "[REDACTED]";

const MAX_DEPTH = 4;
const MAX_STRING = 2000;
const MAX_KEYS = 50;

// Keys whose values are always redacted, regardless of content.
const SENSITIVE_KEY_PATTERN =
  /token|authorization|auth|cookie|secret|passwor|passphrase|api[-_ ]?key|seed|mnemonic|private[-_ ]?key|credential|bearer|session|x-api/i;

// Value patterns redacted inside any string.
const VALUE_PATTERNS: RegExp[] = [
  // Bearer / basic auth values
  /\b(?:bearer|basic)\s+[\w.+/=-]+/gi,
  // XRPL family seeds: base58, start with lowercase "s", ~28-35 chars.
  /\bs[1-9A-HJ-NP-Za-km-z]{24,40}\b/g,
  // JWT-shaped values
  /\beyJ[\w-]+\.[\w-]+\.[\w-]+\b/g,
  // Long credential-like strings (40+ base64-ish chars, no spaces).
  // Deliberately excludes "/" so URL paths in stack traces survive;
  // slash-bearing token formats (JWT, bearer) have dedicated patterns.
  /\b[A-Za-z0-9+_=-]{40,}\b/g,
  // key=value style leaks for sensitive names
  /\b(?:token|secret|password|apikey|api_key|seed|mnemonic)\s*[=:]\s*\S+/gi,
];

// 12+ consecutive lowercase words is mnemonic-shaped; redact whole run.
const MNEMONIC_PATTERN = /\b(?:[a-z]{3,10}\s+){11,23}[a-z]{3,10}\b/g;

export function sanitizeString(value: string): string {
  let out = value.length > MAX_STRING ? value.slice(0, MAX_STRING) + "…" : value;
  for (const pattern of VALUE_PATTERNS) {
    out = out.replace(pattern, REDACTED);
  }
  out = out.replace(MNEMONIC_PATTERN, REDACTED);
  return out;
}

export function isSensitiveKey(key: string): boolean {
  return SENSITIVE_KEY_PATTERN.test(key);
}

export function sanitizeValue(value: unknown, depth = 0): unknown {
  if (value == null) return value;
  if (typeof value === "string") return sanitizeString(value);
  if (typeof value === "number" || typeof value === "boolean") return value;
  if (typeof value === "bigint") return value.toString();
  if (typeof value === "function" || typeof value === "symbol") {
    return undefined;
  }
  if (depth >= MAX_DEPTH) return "[TRUNCATED]";
  if (Array.isArray(value)) {
    return value.slice(0, MAX_KEYS).map((v) => sanitizeValue(v, depth + 1));
  }
  if (value instanceof Error) {
    return {
      name: value.name,
      message: sanitizeString(value.message),
      stack: value.stack ? sanitizeString(value.stack) : undefined,
    };
  }
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    let i = 0;
    for (const [key, v] of Object.entries(value as Record<string, unknown>)) {
      if (i++ >= MAX_KEYS) {
        out["…"] = "[TRUNCATED]";
        break;
      }
      out[key] = isSensitiveKey(key) ? REDACTED : sanitizeValue(v, depth + 1);
    }
    return out;
  }
  return String(value);
}

export function sanitizeDetails(
  details: Record<string, unknown> | undefined,
): Record<string, unknown> | undefined {
  if (!details) return undefined;
  return sanitizeValue(details) as Record<string, unknown>;
}

/** Extract a safe message + stack from an unknown thrown value. */
export function describeError(error: unknown): {
  message: string;
  stack?: string;
} {
  if (error instanceof Error) {
    return {
      message: sanitizeString(error.message),
      stack: error.stack ? sanitizeString(error.stack) : undefined,
    };
  }
  if (typeof error === "string") return { message: sanitizeString(error) };
  if (error == null) return { message: "Unknown error" };
  try {
    // A thrown/rejected plain object can carry secrets in its KEYS
    // (apiKey, authorization, seed, …). Run the structured key-based
    // sanitizer FIRST so those are redacted before serialization —
    // stringifying raw and relying only on value-pattern matching would
    // leak `{"apiKey":"…"}`-shaped values. sanitizeString then catches
    // any secret-shaped values that survive in the serialized form.
    const safe = sanitizeValue(error);
    return { message: sanitizeString(JSON.stringify(safe)).slice(0, 500) };
  } catch {
    return { message: "Unserializable error value" };
  }
}
