import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { posts, blogHref, readingMinutes } from "@/content/blog/posts";
import { absUrl, pageMeta, site } from "@/lib/site";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = pageMeta({
  title: "Guides: Images, PDFs, Grades & Pricing",
  description:
    "Plain-English guides to compressing photos for forms, converting CGPA, calculating marks and pricing products, each with worked examples and a free tool.",
  path: "/blog/",
});

const tone: Record<string, string> = { Images: "image", PDF: "pdf", Students: "student", Business: "business" };

export default function BlogIndex() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 sm:pt-8">
      <Breadcrumbs items={[{ name: "Guides", href: "/blog/" }]} />
      <header className="mt-8 max-w-3xl">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-primary">ToolSprint guides</p>
        <h1 className="mt-2 text-4xl font-extrabold text-ink sm:text-5xl">Guides and how-tos</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-2">
          Short, practical answers to the questions behind our tools: getting a photo under a form&apos;s size limit, converting CGPA, working out marks and pricing for profit.
        </p>
      </header>

      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {posts.map((p) => (
          <li key={p.slug} className={`tone-${tone[p.category]}`}>
            <Link
              href={blogHref(p.slug)}
              className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-card transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-border-strong hover:shadow-pop"
            >
              <span className="flex items-center gap-3 text-xs text-muted">
                <span className="rounded-full bg-tone-soft px-2.5 py-1 font-semibold text-tone">{p.category}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden /> {readingMinutes(p)} min read
                </span>
              </span>
              <h2 className="mt-4 font-sans text-xl font-semibold leading-snug tracking-tight text-ink">{p.h1}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-2">{p.description}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-ink">
                Read guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": absUrl("/blog/") + "#blog",
          name: `${site.name} Guides`,
          url: absUrl("/blog/"),
          inLanguage: "en",
          publisher: { "@id": absUrl("/") + "#organization" },
          isPartOf: { "@id": absUrl("/") + "#website" },
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.h1,
            url: absUrl(blogHref(p.slug)),
            datePublished: p.published,
            dateModified: p.updated,
          })),
        }}
      />
    </div>
  );
}
