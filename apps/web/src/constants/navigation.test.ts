import { describe, expect, it } from "vitest";
import { NAV_LINKS } from "./navigation";

describe("NAV_LINKS", () => {
  it("includes Labs before Inquire", () => {
    expect(NAV_LINKS).toContainEqual({
      label: "Labs",
      href: "/labs",
      index: "04",
    });
    expect(NAV_LINKS.at(-1)).toEqual({
      label: "Inquire",
      href: "/inquire",
      index: "05",
    });
  });
});
