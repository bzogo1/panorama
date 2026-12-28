import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { sql } from "@/lib/db";
import { STORIES, SECTIONS, storiesIn } from "@/lib/data";
import { SignOutButton } from "@/components/sign-out";
import { Icon, ICONS } from "@/components/icons";

export const metadata: Metadata = { title: "Account" };

async function Account() {
  const { data: session } = await auth.getSession();
  if (!session?.user) redirect("/sign-in");
  const u = session.user as {
    id?: string;
    name?: string;
    email?: string;
    emailVerified?: boolean;
    createdAt?: string | Date;
  };

  let savedIds: string[] = [];
  if (u.id) {
    try {
      const rows = (await sql`SELECT story_id FROM saved_stories WHERE user_id = ${u.id} ORDER BY created_at DESC`) as { story_id: string }[];
      savedIds = rows.map((r) => r.story_id);
    } catch {
      try {
        const rows = (await sql`SELECT story_id FROM saved_stories WHERE user_id = ${u.id}`) as { story_id: string }[];
        savedIds = rows.map((r) => r.story_id);
      } catch {
        /* table may not exist yet */
      }
    }
  }
  const savedStories = savedIds
    .map((id) => STORIES.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => !!s);
  const savedSections = new Set(savedStories.map((s) => s.section)).size;

  const initials = (u.name || u.email || "?")
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
  const since = u.createdAt
    ? new Date(u.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    : null;

  const stats: [string, string][] = [
    [String(savedStories.length), savedStories.length === 1 ? "Saved story" : "Saved stories"],
    [String(savedSections), savedSections === 1 ? "Section saved from" : "Sections saved from"],
    ...(since ? ([["Since", since]] as [string, string][]) : []),
  ];

  return (
    <div className="w">
      <div className="acct">
        <span className="acct-av">{initials}</span>
        <h1 className="acct-name">{u.name || "Reader"}</h1>
        <p className="acct-email">{u.email}</p>
        {u.emailVerified === false ? <p className="acct-note">Email not verified yet — saved stories still sync to this account.</p> : null}
        <div className="acct-stats">
          {stats.map(([value, label]) => (
            <div key={label}>
              <b>{value}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="acct-actions">
          <Link className="btn solid" href="/saved">
            Read saved stories
          </Link>
          <Link className="btn" href="/">
            Front page
          </Link>
          <SignOutButton />
        </div>
      </div>

      <div className="acct-panels">
        <section className="acct-panel" aria-labelledby="acct-library">
          <div className="hd">
            <h2 id="acct-library">Your library</h2>
            <Link href="/saved">View all saved</Link>
          </div>
          {savedStories.length ? (
            <ul className="acct-saved">
              {savedStories.slice(0, 5).map((s) => (
                <li key={s.id}>
                  <Link href={`/story/${s.id}`}>
                    <span className="kick red">{s.section}</span>
                    <span className="acct-saved-title">{s.title}</span>
                    <span className="meta">{s.author}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="dek">
              Nothing saved yet. Open any story and choose Save — it will land here and sync to your account.{" "}
              <Link className="acct-inline" href="/">
                Browse the front page
              </Link>
            </p>
          )}
        </section>

        <section className="acct-panel" aria-labelledby="acct-sections">
          <div className="hd">
            <h2 id="acct-sections">Browse your sections</h2>
          </div>
          <ul className="acct-sections">
            {SECTIONS.map((name) => (
              <li key={name}>
                <Link href={`/section/${name.toLowerCase()}`}>
                  <span>{name}</span>
                  <span className="meta">
                    {storiesIn(name).length} {storiesIn(name).length === 1 ? "story" : "stories"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="acct-briefing">
            <p className="kick red">The Morning Briefing</p>
            <p className="dek acct-briefing-dek">The day&rsquo;s essential stories, every weekday morning.</p>
            <Link className="btn solid" href="/#briefing">
              Sign up free <Icon d={ICONS.arrow} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense>
      <Account />
    </Suspense>
  );
}
