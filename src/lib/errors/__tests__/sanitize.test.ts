import { describe, expect, it } from "vitest";
import {
  describeError,
  isSensitiveKey,
  REDACTED,
  sanitizeDetails,
  sanitizeString,
} from "../sanitize";

describe("sanitizeString", () => {
  it("redacts bearer tokens", () => {
    const out = sanitizeString("failed with Authorization: Bearer abc.def.ghi");
    expect(out).not.toContain("abc.def.ghi");
    expect(out).toContain(REDACTED);
  });

  it("redacts XRPL family seeds", () => {
    const seed = "sEdTM1uX8pu2do5XvTnutH6HsouMaM2";
    const out = sanitizeString(`wallet import failed for ${seed}`);
    expect(out).not.toContain(seed);
    expect(out).toContain(REDACTED);
  });

  it("redacts JWT-shaped values", () => {
    const jwt = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIn0.sig-value";
    const out = sanitizeString(`token was ${jwt}`);
    expect(out).not.toContain(jwt);
  });

  it("redacts long credential-like strings", () => {
    const cred = "A".repeat(24) + "b1c2d3e4f5g6h7i8j9k0aaaa";
    const out = sanitizeString(`key: ${cred}`);
    expect(out).not.toContain(cred);
  });

  it("redacts key=value style secret leaks", () => {
    const out = sanitizeString("request failed secret=hunter2 status=500");
    expect(out).not.toContain("hunter2");
  });

  it("redacts mnemonic-shaped word runs", () => {
    const mnemonic =
      "abandon ability able about above absent absorb abstract absurd abuse access accident";
    const out = sanitizeString(`recovery: ${mnemonic}`);
    expect(out).not.toContain("abandon ability");
  });

  it("leaves ordinary messages intact", () => {
    const message = "Market data request failed with status 503";
    expect(sanitizeString(message)).toBe(message);
  });

  it("truncates very long strings", () => {
    const out = sanitizeString("x ".repeat(5000));
    expect(out.length).toBeLessThan(2100);
  });
});

describe("isSensitiveKey", () => {
  it.each([
    "authorization",
    "Cookie",
    "apiKey",
    "api_key",
    "privateKey",
    "seed",
    "mnemonic",
    "password",
    "SESSION_TOKEN",
  ])("flags %s", (key) => {
    expect(isSensitiveKey(key)).toBe(true);
  });

  it("does not flag ordinary keys", () => {
    expect(isSensitiveKey("route")).toBe(false);
    expect(isSensitiveKey("statusCode")).toBe(false);
  });
});

describe("sanitizeDetails", () => {
  it("redacts sensitive keys at any depth", () => {
    const out = sanitizeDetails({
      operation: "fetch",
      request: {
        headers: { authorization: "Bearer 12345", accept: "application/json" },
      },
      apiKey: "top-level-secret",
    });
    const json = JSON.stringify(out);
    expect(json).not.toContain("top-level-secret");
    expect(json).not.toContain("Bearer 12345");
    expect(json).toContain("application/json");
  });

  it("bounds depth instead of recursing forever", () => {
    type Nested = { child?: Nested; label: string };
    const deep: Nested = { label: "0" };
    let cursor = deep;
    for (let i = 1; i < 10; i++) {
      cursor.child = { label: String(i) };
      cursor = cursor.child;
    }
    const out = sanitizeDetails({ deep });
    expect(JSON.stringify(out)).toContain("[TRUNCATED]");
  });

  it("returns undefined for undefined input", () => {
    expect(sanitizeDetails(undefined)).toBeUndefined();
  });
});

describe("describeError", () => {
  it("extracts message and stack from Error instances", () => {
    const err = new Error("boom");
    const out = describeError(err);
    expect(out.message).toBe("boom");
    expect(out.stack).toBeTruthy();
  });

  it("sanitizes secrets inside error messages", () => {
    const err = new Error("failed, seed=sEdTM1uX8pu2do5XvTnutH6HsouMaM2");
    expect(describeError(err).message).not.toContain("sEdTM1uX8pu2do5XvTnutH6HsouMaM2");
  });

  it("handles non-Error values", () => {
    expect(describeError("plain failure").message).toBe("plain failure");
    expect(describeError(null).message).toBe("Unknown error");
    expect(describeError({ reason: "x" }).message).toContain("reason");
  });

  // Security regression: a thrown/rejected plain object must not leak
  // secrets held in its keys. This path is reachable via the global
  // unhandledrejection handler (event.reason).
  it("redacts top-level sensitive keys in plain objects", () => {
    const out = describeError({
      apiKey: "super-secret-value",
      reason: "failed",
    }).message;
    expect(out).not.toContain("super-secret-value");
    expect(out).toContain(REDACTED);
    // Non-sensitive context is preserved.
    expect(out).toContain("failed");
  });

  it("redacts sensitive keys nested inside plain objects", () => {
    const out = describeError({
      nested: { authorization: "Bearer private-value" },
    }).message;
    expect(out).not.toContain("private-value");
  });

  it("redacts XRPL seeds carried on a plain object", () => {
    const out = describeError({
      seed: "sEdTM1uX8pu2do5XvTnutH6HsouMaM2",
    }).message;
    expect(out).not.toContain("sEdTM1uX8pu2do5XvTnutH6HsouMaM2");
  });

  it("keeps harmless plain objects useful", () => {
    const out = describeError({ reason: "network timeout" }).message;
    expect(out).toContain("network timeout");
  });
});
