import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SECTIONS, storiesIn, STORIES } from "@/lib/data";
import { StoryLink, Side, ThumbLink, stamp } from "@/components/bits";
import { Reveal } from "@/components/reveal";

export function generateStaticParams() {
  return SECTIONS.map((s) => ({ slug: s.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const name = SECTIONS.find((s) => s.toLowerCase() === slug);
  return { title: name ?? "Section" };
}

const BLURBS: Record<string, string> = {
  World: "Reporting from correspondents, and the stories connecting places to one another.",
  Politics: "Power, policy and the people arguing over both.",
  Business: "Markets, money and the companies — and coffees — that move through them.",
  Science: "New findings, careful tests and the long road from lab to headline.",
  Climate: "Weather, energy and the adaptations already under way.",
  Culture: "Books, rooms, small theaters and the things people make together.",
  Opinion: "Argument and essay from columnists and readers of the paper.",
};

export default function SectionPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense
      fallback={
        <div className="w">
          <div className="skel" aria-label="Loading section">
            <div className="skelbar wide" />
            <div className="skelbar" />
            <div className="skelgrid">
              <div className="skelbar tall" />
              <div className="skelbar tall" />
              <div className="skelbar tall" />
            </div>
          </div>
        </div>
      }
    >
      <SectionInner params={params} />
    </Suspense>
  );
}

async function SectionInner({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const name = SECTIONS.find((s) => s.toLowerCase() === slug);
  if (!name) notFound();
  const list = [...storiesIn(name)].sort((a, b) => Number(!!b.image) - Number(!!a.image));
  const [first, ...rest] = list;
  const popularElsewhere = STORIES.filter((s) => s.section !== name).slice(0, 4);
  const withImg = rest.filter((s) => s.image);
  const textOnly = rest.filter((s) => !s.image);
  // Text stories used to fill the image row must not reappear in "More in …" below.
  const fillText = withImg.length ? textOnly.slice(0, Math.max(0, 4 - withImg.length)) : [];
  const moreList = withImg.length ? textOnly.slice(fillText.length) : rest;

  return (
    <div className="w">
      <Reveal>
        <header className="sechd">
          <p className="kick red">Section</p>
          <h1 className="h0">{name}</h1>
          <p className="dek">{BLURBS[name] ?? ""}</p>
          <p className="meta">
            {list.length} {list.length === 1 ? "story" : "stories"} · Updated {stamp(list[0]?.id ?? name)}
          </p>
        </header>
      </Reveal>

      {first ? (
        <>
          <Reveal>
            <div className="g seclead">
              <div className="c8">{first.image ? <Side story={first} /> : <StoryLink story={first} h="h1" opts={{ meta: true, save: true }} />}</div>
              <div className="c4">
                <div className="hd mini-hd">
                  <h2>Most read in {name}</h2>
                </div>
                <ol className="pop single">
                  {list.slice(0, 4).map((s) => (
                    <li key={s.id}>
                      <Link className="s" href={`/story/${s.id}`}>
                        <h3 className="h3">{s.title}</h3>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>

          {withImg.length ? (
            <Reveal>
              <div className="g four">
                {withImg.map((s) => (
                  <div className="c3" key={s.id}>
                    <StoryLink story={s} h="h3" opts={{ img: true, kick: true, meta: true, save: true }} />
                  </div>
                ))}
                {fillText.map((s) => (
                  <div className="c3" key={s.id}>
                    <StoryLink story={s} h="h3" opts={{ kick: true, meta: true }} />
                  </div>
                ))}
              </div>
            </Reveal>
          ) : null}

          {moreList.length ? (
            <Reveal>
              <section className="secplain">
                <div className="hd">
                  <h2>More in {name}</h2>
                </div>
                <div className="seclist">
                  {moreList.map((s) => (
                    <ThumbLink key={s.id} story={s} dek />
                  ))}
                </div>
              </section>
            </Reveal>
          ) : null}
        </>
      ) : (
        <p className="dek">No stories in this section yet.</p>
      )}

      <Reveal>
        <section className="secplain">
          <div className="hd">
            <h2>Elsewhere in Panorama</h2>
            <Link href="/">Front page</Link>
          </div>
          <div className="g">
            {popularElsewhere.map((s) => (
              <div className="c3" key={s.id}>
                <StoryLink story={s} h="h3" opts={{ img: !!s.image, kick: true, meta: true, save: !!s.image }} />
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
