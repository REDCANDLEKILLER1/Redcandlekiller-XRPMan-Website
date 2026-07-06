import { describe, expect, it } from "vitest";
import { lockedSlots, type AspectRatio } from "../imageManifest";

function ratioValue(a: AspectRatio): number {
  const [w, h] = a.split("/").map(Number);
  return w / h;
}

describe("image slot lock integrity", () => {
  it("locks exactly 13 slots (Batch 01 = 10, Batch 02 = 3)", () => {
    expect(lockedSlots).toHaveLength(13);
    expect(lockedSlots.filter((s) => s.batch === 1)).toHaveLength(10);
    expect(lockedSlots.filter((s) => s.batch === 2)).toHaveLength(3);
  });

  it("every slot has exact positive source dimensions", () => {
    for (const slot of lockedSlots) {
      expect(slot.sourceDimensions.width, slot.id).toBeGreaterThan(0);
      expect(slot.sourceDimensions.height, slot.id).toBeGreaterThan(0);
    }
  });

  it("source canvas matches its declared source aspect ratio", () => {
    for (const slot of lockedSlots) {
      const canvasRatio =
        slot.sourceDimensions.width / slot.sourceDimensions.height;
      // Allow ≤1% rounding (e.g. 21/9 → 1600×686).
      expect(
        Math.abs(canvasRatio - ratioValue(slot.sourceAspectRatio)),
        slot.id,
      ).toBeLessThan(0.02);
    }
  });

  it("canonical source aspect is the widest rendered aspect (crops horizontally)", () => {
    for (const slot of lockedSlots) {
      const src = ratioValue(slot.sourceAspectRatio);
      // Source must be at least as wide as any rendered container so
      // responsive crops trim the sides, never letterbox.
      expect(src, `${slot.id} vs desktop`).toBeGreaterThanOrEqual(
        ratioValue(slot.desktop.aspectRatio) - 1e-9,
      );
      expect(src, `${slot.id} vs mobile`).toBeGreaterThanOrEqual(
        ratioValue(slot.mobile.aspectRatio) - 1e-9,
      );
    }
  });

  it("unique manifest IDs", () => {
    const ids = lockedSlots.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("every slot is wired to a committed asset (Batch 01 + 02 delivered)", () => {
    for (const slot of lockedSlots) {
      expect(slot.src, slot.id).toMatch(/^\/assets\/images\/.+\.webp$/);
      expect(slot.state, slot.id).toBe("LIVE");
    }
  });
});
