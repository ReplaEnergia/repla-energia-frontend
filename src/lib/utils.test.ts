import { describe, expect, it } from "vitest";
import { safeHttpsUrl } from "./utils";

describe("safeHttpsUrl", () => {
  it("aceita URLs https", () => {
    expect(safeHttpsUrl("https://www.google.com/maps/contrib/123")).toBe("https://www.google.com/maps/contrib/123");
  });

  it.each(["javascript:alert(1)", "JaVaScRiPt:alert(1)", "data:text/html,<script>alert(1)</script>", "http://exemplo.com", "//evil.example", "", null, undefined])(
    "bloqueia %s",
    (url) => {
      expect(safeHttpsUrl(url)).toBeUndefined();
    }
  );
});
