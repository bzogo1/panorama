import Link from "next/link";
import type { Story } from "@/lib/data";

export function img(k: string | null) {
  return k ? `/img/${k}.jpeg` : null;
}

export function Pic({ k, className = "ph" }: { k: string | null; className?: string }) {
  const src = img(k);
  if (!src) return null;
  return <img className={className} src={src} alt="" />;
}

export function StoryLink({
  story,
  h = "h2",
  opts = {},
}: {
  story: Story;
  h?: "h1" | "h2" | "h3";
  opts?: { img?: boolean; name?: boolean; it?: boolean; noDek?: boolean };
}) {
  const Tag = h;
  return (
    <Link className="s" href={`/story/${story.id}`}>
      {opts.img ? <Pic k={story.image} /> : null}
      {opts.name ? <p className="kick">{story.author}</p> : null}
      <Tag className={`${h}${opts.it ? " it" : ""}`}>{story.title}</Tag>
      {opts.noDek ? null : <p className="dek">{story.dek}</p>}
    </Link>
  );
}

export function Side({ story, flip }: { story: Story; flip?: boolean }) {
  return (
    <Link className={`s side${flip ? " flip" : ""}`} href={`/story/${story.id}`}>
      <div>
        <h3 className="h1">{story.title}</h3>
        <p className="dek">{story.dek}</p>
        <p className="meta">By {story.author}</p>
      </div>
      <Pic k={story.image} />
    </Link>
  );
}

export function Sec({
  name,
  to,
  children,
}: {
  name: string;
  to?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="sec">
      <div className="hd">
        <h2>{name}</h2>
        {to ? <Link href={to}>See all</Link> : null}
      </div>
      <div className="g">{children}</div>
    </section>
  );
}

export function Col({ n, children }: { n: number; children: React.ReactNode }) {
  return <div className={`c${n} stack`}>{children}</div>;
}
