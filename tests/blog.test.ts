import { describe, it, expect } from "vitest";
import { posts } from "@/content/blog/posts";
import { toolMap, tools } from "@/lib/tools/registry";

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const links = (s: string) => [...s.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1]);

describe("blog posts", () => {
  it("have unique slugs, titles, descriptions and keywords", () => {
    for (const key of ["slug", "title", "description", "keyword"] as const) {
      expect(new Set(posts.map((p) => p[key])).size, key).toBe(posts.length);
    }
    // titles must not clash with tool titles either
    const toolTitles = new Set(tools.map((t) => t.title));
    for (const p of posts) expect(toolTitles.has(p.title), p.slug).toBe(false);
  });

  for (const p of posts) {
    it(`${p.slug}: meets SEO and content rules`, () => {
      expect(p.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(p.title.length, "title").toBeLessThanOrEqual(49);
      expect(p.description.length, "description").toBeGreaterThanOrEqual(110);
      expect(p.description.length, "description").toBeLessThanOrEqual(160);
      expect(p.updated >= p.published).toBe(true);
      expect(p.faq.length).toBeGreaterThanOrEqual(3);
      expect(p.tools.length).toBeGreaterThanOrEqual(1);
      for (const t of p.tools) expect(toolMap[t], `tool ${t}`).toBeTruthy();

      const text = [p.lead, ...p.body.flatMap((b) => ("p" in b ? [b.p] : "ul" in b ? b.ul : "ol" in b ? b.ol : "note" in b ? [b.note] : "table" in b ? b.table.rows.flat() : [])), ...p.faq.map((f) => f.a)].join(" ");
      expect(words(text), "word count").toBeGreaterThanOrEqual(450);

      // every internal link points at a real page
      for (const href of links(text)) {
        const tool = /^\/tools\/([^/]+)\/$/.exec(href);
        const post = /^\/blog\/([^/]+)\/$/.exec(href);
        if (tool) expect(toolMap[tool[1]], href).toBeTruthy();
        else if (post) expect(posts.some((x) => x.slug === post[1]), href).toBe(true);
        else expect(href, "internal links end with /").toMatch(/\/$/);
      }
      for (const b of p.body) if ("tool" in b) expect(toolMap[b.tool], `cta ${b.tool}`).toBeTruthy();
    });
  }
});
