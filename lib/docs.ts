import { readFileSync } from "node:fs";
import { Marked } from "marked";

export const appUrl = (
  process.env.SAMA_APP_URL ||
  (process.env.NODE_ENV === "development" ? "http://localhost:3200" : "https://sama-finance-fe.vercel.app")
).replace(/\/$/, "");

const sections = [
  ["Getting started", ["introduction", "why-sama", "quickstart", "wallet"]],
  ["Using SAMA", ["markets", "swap", "rebalance", "smart-advice", "circles", "activity"]],
  ["Concepts", ["matching", "rounds", "orders", "settlement", "leftovers", "assets"]],
  ["Security", ["security", "verification"]],
  ["Developers", ["architecture", "solana", "coingecko", "setup", "api", "indexer", "contract", "signing"]],
  ["Reference", ["glossary", "faq", "limitations", "roadmap"]],
  ["Brand", ["brand"]],
  ["Support", ["help"]],
] as const;

const navigationLabels: Partial<Record<string, string>> = {
  wallet: "Wallet",
  rebalance: "Rebalance",
  activity: "Activity",
  matching: "Matching",
  orders: "Orders",
  "why-sama": "Why SAMA",
  "smart-advice": "Smart advice",
  rounds: "Rounds",
  settlement: "Settlement",
  leftovers: "Leftovers",
  assets: "Assets",
  architecture: "Architecture",
  solana: "Solana",
  coingecko: "CoinGecko data",
  roadmap: "Roadmap",
  contract: "Program",
  signing: "Signing",
  glossary: "Glossary",
  faq: "FAQ",
  limitations: "Limits",
  security: "Security",
  verification: "Verification",
  brand: "Brand kit",
};

function readDoc(slug: string, group: string) {
  const markdown = readFileSync(`content/${slug}.md`, "utf8")
    .replaceAll("\r\n", "\n")
    .replaceAll("{{app}}", appUrl)
    .trim();
  const [heading, summary, ...body] = markdown.split(/\n\n+/);
  const title = heading.replace(/^# /, "");
  const href = slug === "introduction" ? "/" : `/${slug}/`;
  const anchors: { id: string; label: string }[] = [];
  const parser = new Marked({
    renderer: {
      heading({ text, depth }) {
        const id = text
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/-$/, "");
        if (depth === 2) anchors.push({ id, label: text });
        return `<h${depth} id="${id}"><a href="#${id}">${text}</a></h${depth}>`;
      },
    },
  });

  // Markdown comes exclusively from the trusted files in this repository.
  const html = parser.parse(body.join("\n\n"), { async: false });
  const search = markdown.split(/^## /m).map((part, index) => {
    const anchor = anchors[index - 1];
    return {
      href: href + (anchor ? "#" + anchor.id : ""),
      title: anchor?.label ?? title,
      context: anchor ? title : group,
      text: part
        .slice(part.indexOf("\n"))
        .replace(/\]\(.*?\)|[*#`\[\]]/g, "")
        .replace(/\s+/g, " ")
        .trim(),
    };
  });
  return { slug, title, summary, href, group, markdown, html, anchors, search };
}

export const pages = sections.flatMap(([group, slugs]) => slugs.map((slug) => readDoc(slug, group)));
export const navigation = sections.map(([group]) => ({
  group,
  links: pages
    .filter((page) => page.group === group)
    .map(({ slug, title, href }) => ({ slug, href, label: navigationLabels[slug] ?? title })),
}));
export const searchIndex = pages.flatMap((page) => page.search);
export type SearchEntry = (typeof searchIndex)[number];
export type Navigation = typeof navigation;
