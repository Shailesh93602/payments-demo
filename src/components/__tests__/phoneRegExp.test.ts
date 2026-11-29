import { describe, expect, it } from "vitest";
import { phoneRegExp } from "../UserSettingsForm";

describe("phoneRegExp", () => {
  it.each(["(415) 555-0132", "+1 415 555 0132", "+1 (415) 555-0132", "398-225-9900", "4155550132"])(
    "accepts %s",
    (phone) => {
      expect(phoneRegExp.test(phone)).toBe(true);
    }
  );

  it.each(["abc", "555-01x2", "++1 415", "12", "(415 555-0132"])("rejects %s", (phone) => {
    expect(phoneRegExp.test(phone)).toBe(false);
  });

  it("answers quickly on long input", () => {
    const start = Date.now();
    expect(phoneRegExp.test("1".repeat(5000) + "x")).toBe(false);
    expect(Date.now() - start).toBeLessThan(100);
  });
});
