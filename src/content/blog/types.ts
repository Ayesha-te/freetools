/** One piece of an article body. Inline text supports **bold** and [link text](/path/). */
export type Block =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; rows: string[][]; caption?: string } }
  | { note: string }
  | { tool: string; text: string };

export interface BlogPost {
  slug: string;
  /** <title> text; " | ToolSprint" is appended, so keep it to 49 characters or fewer. */
  title: string;
  /** On-page H1, can be longer and more natural than the title. */
  h1: string;
  /** Meta description, 110–160 characters. */
  description: string;
  /** Main search phrase the post targets. */
  keyword: string;
  category: "Images" | "PDF" | "Students" | "Business";
  published: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  /** Opening paragraph shown under the H1 (answers the question straight away). */
  lead: string;
  body: Block[];
  faq: { q: string; a: string }[];
  /** Tool slugs to promote, most relevant first. */
  tools: string[];
}
