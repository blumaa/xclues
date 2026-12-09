import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

const css = readFileSync(resolve(__dirname, "Footer.css"), "utf-8");

describe("Footer CSS", () => {
  it("styles only .footer-link anchors, so the archive pill keeps its own size and color", () => {
    expect(css).not.toMatch(/\.footer a\b/);
    expect(css).toMatch(/\.footer-link\s*\{/);
  });

  it("centers short link text inside the 44px min-width tap target", () => {
    const rule = css.match(/\.footer-link\s*\{([^}]*)\}/)?.[1] ?? "";
    expect(rule).toMatch(/justify-content:\s*center/);
  });
});
