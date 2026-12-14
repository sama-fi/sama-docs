import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight, CircleHelp, List } from "lucide-react";
import { pages } from "@/lib/docs";
import { CopyPage, Outline } from "./article-tools";

export function Article({ page }: { page: (typeof pages)[number] }) {
  const index = pages.indexOf(page);
  const previous = pages[index - 1];
  const next = pages[index + 1];
  const intro = index === 0;

  return (
    <>
      <main id="content">
        <article>
          <div className="article-bar">
            <div className="crumb">
              {page.group}
              <ChevronRight size={14} />
              {page.title}
            </div>
            <CopyPage markdown={page.markdown} />
          </div>
          <h1>{intro ? "What is SAMA?" : page.title}</h1>
          <p className="summary">{page.summary}</p>
          {intro && <div className="illustration" aria-hidden="true" />}
          <div className="prose" dangerouslySetInnerHTML={{ __html: page.html }} />
        </article>
        <nav aria-label="Read more" className="pagination">
          {previous && (
            <Link href={previous.href}>
              <ArrowLeft />
              <span>
                <small>Previous</small>
                {previous.title}
              </span>
            </Link>
          )}
          {next && (
            <Link className="next" href={next.href}>
              <span>
                <small>Next</small>
                {next.title}
              </span>
              <ArrowRight />
            </Link>
          )}
        </nav>
      </main>
      <aside className="outline">
        <div className="outline-title">
          <List size={16} />
          On this page
        </div>
        <Outline anchors={page.anchors} key={page.slug} />
        {page.slug !== "help" && (
          <Link className="help" href="/help/">
            <CircleHelp size={16} />
            Get help
          </Link>
        )}
      </aside>
    </>
  );
}
