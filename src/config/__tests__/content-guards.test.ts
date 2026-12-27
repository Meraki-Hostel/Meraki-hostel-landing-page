// @vitest-environment node
import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { SCREENSHOT_CAPTION, sample, content } from "@/config/site-content";
import { brand } from "@/config/brand";
import { legal } from "@/config/legal";

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory())
      return entry === "__tests__" ? [] : files(path);
    return /\.(ts|tsx)$/.test(entry) ? [path] : [];
  });
}

describe("content guards", () => {
  it("flags all preview data as illustrative", () => {
    expect(sample.illustrative).toBe(true);
  });

  it("keeps the brand name and hex colours out of components (rename-safe, tokens-only)", () => {
    for (const file of files(join(process.cwd(), "src/components"))) {
      const source = readFileSync(file, "utf8");
      expect(source, file).not.toMatch(new RegExp(`\\b${brand.name}\\b`));
      expect(source, file).not.toMatch(/#[0-9a-fA-F]{6}\b/);
    }
  });

  it("makes no forbidden claims in copy", () => {
    const copy = JSON.stringify(content).toLowerCase();
    for (const phrase of [
      "trusted by",
      "testimonial",
      "reconciled automatically",
      "collect rent online",
      "enterprise-grade",
      "ai-powered",
      "free trial",
      "coming in q",
    ]) {
      expect(copy).not.toContain(phrase);
    }
  });

  // Each of these was once on the site and is not in the real product
  // (specs/06 §3.3). Remove a phrase only when the product ships it.
  it("claims nothing the real product does not do, on any rendered page", () => {
    const rendered = [
      JSON.stringify(content),
      ...["src/app", "src/components/sections"].flatMap((dir) =>
        files(join(process.cwd(), dir)).map((f) => readFileSync(f, "utf8")),
      ),
    ]
      .join("\n")
      .replace(/\s+/g, " ")
      .toLowerCase();
    for (const phrase of [
      "per-day",
      "photo id",
      "curfew",
      "shift attendance",
      "duty checklist",
      "parent alert",
      "emergency contact alert",
      "preventative schedule",
      "scheduled servicing",
      "serial number",
      "specific wings",
      "audible",
      "performance metrics",
      "staff performance",
      "tax summar",
      "payment link",
      "dorm sharing",
      "dorm room",
      "waitlist",
      "broadcast",
      "supported 24/7",
    ]) {
      expect(rendered, phrase).not.toContain(phrase);
    }
  });

  it("says online rent payment is coming soon, never that it works today", () => {
    const pages = ["about", "contact", "pricing", "request-setup"].flatMap(
      (dir) => files(join(process.cwd(), "src/app", dir)),
    );
    const rendered = [
      JSON.stringify(content),
      ...[
        ...pages,
        ...files(join(process.cwd(), "src/components/sections")),
      ].map((f) => readFileSync(f, "utf8")),
    ]
      .join("\n")
      .replace(/\s+/g, " ")
      .toLowerCase();
    for (const phrase of [
      "razorpay",
      "payout account",
      "pay online",
      "pays rent",
      "pay by upi",
      "pay their dues",
      "net banking",
    ]) {
      expect(rendered, phrase).not.toContain(phrase);
    }
    expect(JSON.stringify(content.faq.items)).toContain(
      "Online rent payment is coming soon. Today, managers record payments and residents get PDF receipts.",
    );
  });

  it("shows one plan with no price, no checkout and no unreleased features", () => {
    const rendered = [
      JSON.stringify(content),
      JSON.stringify(brand),
      ...[
        "src/app",
        "src/components/sections",
        "src/components/layout",
      ].flatMap((dir) =>
        files(join(process.cwd(), dir)).map((f) => readFileSync(f, "utf8")),
      ),
    ]
      .join("\n")
      .replace(/\s+/g, " ");
    // "Growth" and "Portfolio" are ordinary words, so only plan names are matched.
    expect(rendered).not.toMatch(
      /\bStarter\b|Growth plan|Portfolio plan|Everything in (Starter|Growth)|1,999|4,999|14,999|₹\s?(10|20|499)\b|per occupied bed/i,
    );
    expect(rendered).not.toMatch(/checkout|See Plans|choose (your|a) plan/i);
    expect(rendered).not.toMatch(
      /\bAndroid\b|\biOS\b|WhatsApp reminder|parent(al)? approval|Excel|export everything/i,
    );
    expect(content.pricing.priceLabel).toBe("Contact us for pricing");
  });

  it("keeps old plans, prices and on-site payment out of the legal pages", () => {
    const text = JSON.stringify(legal);
    expect(text).not.toMatch(/starter|growth|portfolio|razorpay|checkout|₹/i);
    for (const page of [legal.privacy, legal.terms, legal.refund]) {
      expect(page.reviewStatus).toBe("draft");
    }
  });

  it("shows no placeholder text and promises 24-hour setup only", () => {
    const rendered = [
      JSON.stringify(content),
      ...files(join(process.cwd(), "src/components/sections")).map((f) =>
        readFileSync(f, "utf8"),
      ),
    ]
      .join("\n")
      .replace(/\s+/g, " ")
      .toLowerCase();
    expect(rendered).not.toContain("screenshot placeholder");
    expect(rendered).not.toContain("real interface mockup");
    expect(rendered).not.toMatch(/(2|two) hours|(on )?day (1|one)\b/);
    expect(content.hero.previewCaption).toBe(SCREENSHOT_CAPTION);
  });

  it("answers the FAQ questions with confident, factually correct live facts", () => {
    expect(content.faq.items).toHaveLength(5);
    const text = JSON.stringify(content.faq.items).toLowerCase();
    expect(text).not.toContain("isn't available yet");
    expect(text).not.toContain("we're exploring it");
  });
});
