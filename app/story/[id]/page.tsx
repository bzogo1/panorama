import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { STORIES, story as get, storiesIn } from "@/lib/data";
import { StoryLink, Pic, Sec } from "@/components/bits";
import { ArticleTools } from "@/components/widgets";

export function generateStaticParams() {
  return STORIES.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const s = get(id);
  return { title: s?.title ?? "Story" };
}

const DATE = "December 27, 2026";

export default async function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const x = get(id);
  if (!x) notFound();

  const paragraphs = [...x.body];
  const quote = (x.body[2] || "").match(/“[^”]+”/);
  const nodes: React.ReactNode[] = [];
  paragraphs.forEach((t, i) => {
    if (quote && i === 4) nodes.push(<blockquote key="q">{quote[0]}</blockquote>);
    nodes.push(<p key={i}>{t}</p>);
  });

  const mins = `${Math.max(1, Math.round(paragraphs.join(" ").split(" ").length / 200))} min read`;
  const more = [
    ...storiesIn(x.section).filter((s) => s.id !== x.id),
    ...STORIES.filter((s) => s.section !== x.section),
  ].slice(0, 4);

  return (
    <>
      <article className="w">
        <header className="art">
          <Link className="kick" href={`/section/${x.section.toLowerCase()}`}>
            {x.section}
          </Link>
          <h1>{x.title}</h1>
          <p className="dek big">{x.dek}</p>
          <div className="by">
            <span className="av">
              {x.author
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </span>
            <div>
              <b>{x.author}</b>
              {DATE}, {mins}
            </div>
          </div>
          <ArticleTools id={x.id} />
        </header>
        {x.image ? (
          <figure className="fig">
            <Pic k={x.image} className="ph" />
            <figcaption className="cap">Illustrative photo</figcaption>
          </figure>
        ) : null}
        <div className="body">{nodes}</div>
      </article>
      <div className="w">
        <Sec name={`More in ${x.section}`} to={`/section/${x.section.toLowerCase()}`}>
          {more.map((s) => (
            <div className="c3" key={s.id}>
              <StoryLink story={s} h="h3" />
            </div>
          ))}
        </Sec>
      </div>
    </>
  );
}
