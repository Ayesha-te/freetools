import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ArrowRight, Lightbulb } from "lucide-react";
import type { Block } from "@/content/blog/types";
import { toolMap, toolHref } from "@/lib/tools/registry";
import ToolIcon from "@/components/ToolIcon";

/** Turns **bold** and [text](/path/) into elements. Internal links use next/link. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const bold = /^\*\*([^*]+)\*\*$/.exec(part);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("/") ? (
            <Link key={i} href={href}>
              {label}
            </Link>
          ) : (
            <a key={i} href={href} rel="noopener noreferrer" target="_blank">
              {label}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function headings(blocks: Block[]) {
  return blocks.filter((b): b is { h2: string } => "h2" in b).map((b) => ({ id: slugify(b.h2), label: b.h2 }));
}

function ToolCta({ slug, text }: { slug: string; text: string }) {
  const t = toolMap[slug];
  if (!t) return null;
  return (
    <div className={`tone-${t.category} not-prose my-8`}>
      <Link
        href={toolHref(slug)}
        className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 shadow-card transition-[border-color,box-shadow] hover:border-border-strong hover:shadow-pop"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-tone-soft text-tone">
          <ToolIcon name={t.icon} className="h-6 w-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-ink">{t.name}</span>
          <span className="mt-0.5 block text-sm text-ink-2">{text}</span>
        </span>
        <span className="hidden shrink-0 items-center gap-1 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-bg sm:inline-flex">
          Open tool <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </Link>
    </div>
  );
}

export default function ArticleBody({ blocks }: { blocks: Block[] }) {
  const out: ReactNode[] = blocks.map((b, i) => {
    if ("h2" in b)
      return (
        <h2 key={i} id={slugify(b.h2)}>
          {b.h2}
        </h2>
      );
    if ("h3" in b) return <h3 key={i}>{b.h3}</h3>;
    if ("p" in b)
      return (
        <p key={i}>
          <Inline text={b.p} />
        </p>
      );
    if ("ul" in b)
      return (
        <ul key={i}>
          {b.ul.map((x, j) => (
            <li key={j}>
              <Inline text={x} />
            </li>
          ))}
        </ul>
      );
    if ("ol" in b)
      return (
        <ol key={i}>
          {b.ol.map((x, j) => (
            <li key={j}>
              <Inline text={x} />
            </li>
          ))}
        </ol>
      );
    if ("table" in b)
      return (
        <div key={i} className="not-prose my-6 overflow-x-auto rounded-2xl border border-border bg-surface">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            {b.table.caption && <caption className="px-4 pt-3 text-left text-xs font-medium uppercase tracking-[0.12em] text-muted">{b.table.caption}</caption>}
            <thead>
              <tr className="border-b border-border">
                {b.table.head.map((h, j) => (
                  <th key={j} scope="col" className="px-4 py-3 font-semibold text-ink">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.table.rows.map((r, j) => (
                <tr key={j} className="border-b border-border last:border-0">
                  {r.map((c, k) => (
                    <td key={k} className="px-4 py-2.5 text-ink-2 tabular-nums">
                      <Inline text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    if ("note" in b)
      return (
        <div key={i} className="not-prose my-6 flex gap-3 rounded-2xl border border-primary/25 bg-primary-soft px-5 py-4 text-[0.95rem] leading-relaxed text-ink">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <p>
            <Inline text={b.note} />
          </p>
        </div>
      );
    if ("tool" in b) return <ToolCta key={i} slug={b.tool} text={b.text} />;
    return null;
  });
  return <>{out}</>;
}
