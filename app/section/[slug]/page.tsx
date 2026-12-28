import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SECTIONS, storiesIn } from "@/lib/data";
import { StoryLink, Side, Pic } from "@/components/bits";
import Link from "next/link";

export function generateStaticParams() {
  return SECTIONS.map((s) => ({ slug: s.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const name = SECTIONS.find((s) => s.toLowerCase() === slug);
  return { title: name ?? "Section" };
}

export default async function SectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const name = SECTIONS.find((s) => s.toLowerCase() === slug);
  if (!name) notFound();
  const list = [...storiesIn(name)].sort((a, b) => Number(!!b.image) - Number(!!a.image));
  const [first, ...rest] = list;

  return (
    <div className="w">
      <h1 className="h0" style={{ padding: "36px 0 24px" }}>
        {name}
      </h1>
      {first ? (
        <>
          <div className="g">
            <div className="c12">{first.image ? <Side story={first} /> : <StoryLink story={first} h="h1" />}</div>
          </div>
          <div className="g four">
            {rest.map((s) => (
              <div className="c3" key={s.id}>
                <StoryLink story={s} h="h3" />
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="dek">No stories in this section yet.</p>
      )}
    </div>
  );
}
