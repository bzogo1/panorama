import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { STORIES, story as get, storiesIn } from "@/lib/data";
import { StoryLink, Pic, Sec, Avatar, minsRead, stamp } from "@/components/bits";
import { ArticleTools, ShareRail, FollowButton } from "@/components/widgets";
import { Reveal } from "@/components/reveal";
import { Icon, ICONS } from "@/components/icons";
import { cacheLife } from "next/cache";

async function todayLabel() {
  "use cache";
  cacheLife("days");
  return new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function generateStaticParams() {
  return STORIES.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const s = get(id);
  return { title: s?.title ?? "Story", description: s?.dek };
}

export default function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense
      fallback={
        <div className="w">
          <div className="skel" aria-label="Loading story">
            <div className="skelbar wide" />
            <div className="skelbar" />
            <div className="skelbar" />
            <div className="skelbar" />
          </div>
        </div>
      }
    >
      <StoryInner params={params} />
    </Suspense>
  );
}

async function StoryInner({ params }: { params: Promise<{ id: string }> }) {
  const DATE = await todayLabel();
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

  const mins = minsRead(x);
  const more = [
    ...storiesIn(x.section).filter((s) => s.id !== x.id),
    ...STORIES.filter((s) => s.section !== x.section),
  ].slice(0, 4);

  const idx = STORIES.findIndex((s) => s.id === x.id);
  const prev = STORIES[(idx - 1 + STORIES.length) % STORIES.length];
  const next = STORIES[(idx + 1) % STORIES.length];

  const sameAuthor = STORIES.filter((s) => s.author === x.author && s.id !== x.id).slice(0, 2);

  return (
    <>
      <article className="w">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Front page</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/section/${x.section.toLowerCase()}`}>{x.section}</Link>
        </nav>
        <div className="artrow">
          <div className="artmain">
            <header className="art">
              <Link className="kick red" href={`/section/${x.section.toLowerCase()}`}>
                {x.section}
              </Link>
              <h1>{x.title}</h1>
              <p className="dek big">{x.dek}</p>
              <div className="by">
                <Avatar name={x.author} />
                <div>
                  <b>{x.author}</b>
                  {DATE}, {mins} · {stamp(x.id)}
                </div>
              </div>
              <ArticleTools id={x.id} />
            </header>
            {x.image ? (
              <figure className="fig">
                <Pic k={x.image} className="ph" />
                <figcaption className="cap">
                  An illustrative photograph for this story. <span>Panorama</span>
                </figcaption>
              </figure>
            ) : null}
            <div className="body">{nodes}</div>

            <div className="artend">
              <div className="chips" aria-label="Topics">
                <Link className="chip" href={`/section/${x.section.toLowerCase()}`}>
                  {x.section}
                </Link>
                <Link className="chip" href={`/section/${x.section.toLowerCase()}`}>
                  {x.author}
                </Link>
                <span className="chip static">{mins}</span>
              </div>

              <div className="authorcard">
                <Avatar name={x.author} />
                <div>
                  <p className="kick">{x.author}</p>
                  <p className="dek">
                    {x.author} covers {x.section.toLowerCase()} for Panorama
                    {sameAuthor.length ? `. Recent work includes “${sameAuthor[0].title}.”` : "."}
                  </p>
                </div>
                <FollowButton name={x.author} />
              </div>

              <nav className="prevnext" aria-label="More stories">
                <Link href={`/story/${prev.id}`} className="pn">
                  <span className="pnlab">
                    <Icon d={ICONS.arrow} /> Previous story
                  </span>
                  <span className="pntitle">{prev.title}</span>
                </Link>
                <Link href={`/story/${next.id}`} className="pn right">
                  <span className="pnlab">
                    Next story <Icon d={ICONS.arrow} />
                  </span>
                  <span className="pntitle">{next.title}</span>
                </Link>
              </nav>
            </div>
          </div>
          <aside className="railwrap">
            <ShareRail id={x.id} />
          </aside>
        </div>
      </article>
      <div className="w">
        <Reveal>
          <Sec name={`More in ${x.section}`} to={`/section/${x.section.toLowerCase()}`}>
            {more.map((s) => (
              <div className="c3" key={s.id}>
                <StoryLink story={s} h="h3" opts={{ kick: true, meta: true, img: !!s.image, save: !!s.image }} />
              </div>
            ))}
          </Sec>
        </Reveal>
      </div>
    </>
  );
}
