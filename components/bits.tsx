import Link from "next/link";
import type { Story } from "@/lib/data";
import { SaveButton } from "./widgets";

export function img(k: string | null) {
  return k ? `/img/${k}.jpeg` : null;
}

export function Pic({ k, className = "ph" }: { k: string | null; className?: string }) {
  const src = img(k);
  if (!src) return null;
  return (
    <span className="phwrap">
      <img className={className} src={src} alt="" loading="lazy" />
    </span>
  );
}

/** Deterministic pseudo-timestamps so cards read like a live paper. */
export function stamp(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  const mins = 8 + (h % 600);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  return hrs === 1 ? "1h ago" : `${hrs}h ago`;
}

export function minsRead(s: Story) {
  const words = [s.title, s.dek, ...s.body].join(" ").split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

export function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("");
}

export function Avatar({ name, sm }: { name: string; sm?: boolean }) {
  return (
    <span className={`av${sm ? " sm" : ""}`} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

type CardOpts = { img?: boolean; name?: boolean; it?: boolean; noDek?: boolean; kick?: boolean; meta?: boolean; save?: boolean };

export function StoryLink({
  story,
  h = "h2",
  opts = {},
}: {
  story: Story;
  h?: "h1" | "h2" | "h3";
  opts?: CardOpts;
}) {
  const Tag = h;
  const link = (
    <>
      {opts.img ? <Pic k={story.image} /> : null}
      {opts.kick ? <p className="kick">{story.section}</p> : null}
      {opts.name ? <p className="kick">{story.author}</p> : null}
      <Tag className={`${h}${opts.it ? " it" : ""}`}>{story.title}</Tag>
      {opts.noDek ? null : <p className="dek">{story.dek}</p>}
      {opts.meta ? (
        <p className="meta">
          By {story.author} <span className="dot" aria-hidden="true">·</span> {stamp(story.id)}
        </p>
      ) : null}
    </>
  );
  if (opts.save) {
    return (
      <div className="card">
        <Link className="s" href={`/story/${story.id}`}>
          {link}
        </Link>
        <SaveButton id={story.id} iconOnly />
      </div>
    );
  }
  return (
    <Link className="s" href={`/story/${story.id}`}>
      {link}
    </Link>
  );
}

/** Horizontal thumb + headline row, the workhorse of section fronts. */
export function ThumbLink({ story, dek }: { story: Story; dek?: boolean }) {
  return (
    <div className="card">
      <Link className="s thumbrow" href={`/story/${story.id}`}>
        <span className="thumbtx">
          <p className="kick">{story.section}</p>
          <h3 className="h3">{story.title}</h3>
          {dek ? <p className="dek">{story.dek}</p> : null}
          <p className="meta">
            By {story.author} <span className="dot" aria-hidden="true">·</span> {stamp(story.id)}
          </p>
        </span>
        {story.image ? <Pic k={story.image} className="ph thumb" /> : null}
      </Link>
      <SaveButton id={story.id} iconOnly />
    </div>
  );
}

export function Side({ story, flip }: { story: Story; flip?: boolean }) {
  return (
    <Link className={`s side${flip ? " flip" : ""}`} href={`/story/${story.id}`}>
      <div>
        <p className="kick">{story.section}</p>
        <h3 className="h1">{story.title}</h3>
        <p className="dek">{story.dek}</p>
        <p className="meta">
          By {story.author} <span className="dot" aria-hidden="true">·</span> {minsRead(story)} <span className="dot" aria-hidden="true">·</span> {stamp(story.id)}
        </p>
      </div>
      <Pic k={story.image} />
    </Link>
  );
}

export function Sparkline({ points, up }: { points: number[]; up: boolean }) {
  const w = 72;
  const hgt = 22;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const rng = max - min || 1;
  const pts = points
    .map((p, i) => `${((i / (points.length - 1)) * w).toFixed(1)},${(hgt - 2 - ((p - min) / rng) * (hgt - 4)).toFixed(1)}`)
    .join(" ");
  return (
    <svg className={`spark ${up ? "up" : "dn"}`} viewBox={`0 0 ${w} ${hgt}`} aria-hidden="true" preserveAspectRatio="none">
      <polyline points={`${pts} ${w},${hgt} 0,${hgt}`} className="sparkfill" stroke="none" />
      <polyline points={pts} fill="none" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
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
