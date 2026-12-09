import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

const css = readFileSync(resolve(__dirname, "XIcon.css"), "utf-8");

describe("XIcon CSS", () => {
  // Safari/WebKit sizes a viewBox-only <svg> flex item to 0x0, so icons vanish.
  it("sizes the child svg to fill the icon box", () => {
    const rule = css.match(/\.xicon\s*>\s*svg\s*\{[^}]*\}/)?.[0] ?? "";
    expect(rule).toContain("width: 100%");
    expect(rule).toContain("height: 100%");
  });
});
