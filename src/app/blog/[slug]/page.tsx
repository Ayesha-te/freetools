import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
import { posts, postMap, blogHref, readingMinutes, formatDate, categoryTone } from "@/content/blog/posts";
import { toolMap, toolHref } from "@/lib/tools/registry";
import { absUrl, site, pageMeta, ogImages } from "@/lib/site";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ArticleBody, { Inline, headings } from "@/components/blog/ArticleBody";
import ToolCard from "@/components/ToolCard";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = postMap[slug];
  if (!p) return {};
  const base = pageMeta({ title: p.title, description: p.description, path: blogHref(slug) });
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: p.published, modifiedTime: p.updated, section: p.category },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = postMap[slug];
  if (!p) notFound();
  const url = absUrl(blogHref(slug));
  const toc = [...headings(p.body), { id: "faq", label: "FAQ" }];
  const tools = p.tools.map((t) => toolMap[t]).filter(Boolean);
  const more = posts.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <div className={`tone-${categoryTone[p.category]}`}>
      <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 sm:pt-8">
        <Breadcrumbs items={[{ name: "Guides", href: "/blog/" }, { name: p.title, href: blogHref(slug) }]} />

        <header className="mt-8 max-w-3xl">
          <p className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="rounded-full bg-tone-soft px-2.5 py-1 font-semibold text-tone">{p.category}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden /> {readingMinutes(p)} min read
            </span>
            <span>
              Updated <time dateTime={p.updated}>{formatDate(p.updated)}</time>
            </span>
          </p>
          <h1 className="mt-4 text-[2rem] font-extrabold leading-tight text-ink sm:text-5xl">{p.h1}</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-2">
            <Inline text={p.lead} />
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_13rem]">
          <article className="prose-content min-w-0 max-w-3xl">
            <ArticleBody blocks={p.body} />

            <h2 id="faq">Frequently asked questions</h2>
            <div className="mt-4">
              <FaqList items={p.faq} />
            </div>

            <p className="mt-8 text-sm text-muted">
              Written by the {site.name} team. Published <time dateTime={p.published}>{formatDate(p.published)}</time>. Spotted a mistake?{" "}
              <Link href="/contact/">Tell us</Link>.
            </p>
          </article>

          <aside className="hidden lg:block" aria-label="On this page">
            <nav className="sticky top-24">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">On this page</p>
              <ul className="mt-3 space-y-0.5 border-l border-border text-sm">
                {toc.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-4 text-ink-2 transition-colors hover:border-ink hover:text-ink">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>

        <AdSlot placement="content" />

        {tools.length > 0 && (
          <section className="mt-16" aria-labelledby="tools-h">
            <h2 id="tools-h" className="text-2xl font-bold text-ink">
              Tools from this guide
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {tools.map((t) => (
                <ToolCard key={t.slug} tool={t} />
              ))}
            </div>
          </section>
        )}

        <section className="mt-16" aria-labelledby="more-h">
          <div className="flex items-end justify-between gap-4">
            <h2 id="more-h" className="text-2xl font-bold text-ink">
              More guides
            </h2>
            <Link href="/blog/" className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-ink hover:underline hover:underline-offset-4">
              All guides <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-5 grid gap-3 md:grid-cols-3">
            {more.map((m) => (
              <li key={m.slug}>
                <Link href={blogHref(m.slug)} className="block h-full rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{m.category}</span>
                  <span className="mt-2 block font-semibold leading-snug text-ink">{m.h1}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          mainEntityOfPage: url,
          headline: p.h1,
          description: p.description,
          image: ogImages.map((i) => `${site.url}${i.url}`),
          datePublished: p.published,
          dateModified: p.updated,
          inLanguage: "en",
          articleSection: p.category,
          keywords: p.keyword,
          author: { "@type": "Organization", name: `${site.name} team`, url: absUrl("/about/") },
          publisher: { "@id": absUrl("/") + "#organization", "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/logo.png` } },
          isPartOf: { "@id": absUrl("/blog/") + "#blog" },
          mentions: tools.map((t) => ({ "@type": "WebApplication", name: t.name, url: absUrl(toolHref(t.slug)) })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </div>
  );
}
