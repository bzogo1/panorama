"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { STORIES } from "@/lib/data";
import { StoryLink } from "@/components/bits";
import { getSavedIds as getSaved } from "@/lib/saved";
import { authClient } from "@/lib/auth-client";
import { Icon, ICONS } from "@/components/icons";
import { Reveal } from "@/components/reveal";

export default function SavedPage() {
  const [ids, setIds] = useState<string[] | null>(null);
  useEffect(() => {
    const local = getSaved();
    authClient
      .getSession()
      .then(async ({ data }) => {
        if (!data?.user) return local;
        const res = await fetch("/api/saved");
        if (!res.ok) return local;
        const { ids: remote } = await res.json();
        return [...new Set([...local, ...remote])];
      })
      .then(setIds)
      .catch(() => setIds(local));
  }, []);

  if (ids === null)
    return (
      <div className="w">
        <div className="skel" aria-label="Loading saved stories">
          <div className="skelbar wide" />
          <div className="skelbar" />
          <div className="skelgrid">
            <div className="skelbar tall" />
            <div className="skelbar tall" />
            <div className="skelbar tall" />
          </div>
        </div>
      </div>
    );
  const list = ids.map((id) => STORIES.find((s) => s.id === id)).filter((s): s is NonNullable<typeof s> => !!s);
  const [first, ...rest] = [...list].sort((a, b) => Number(!!b.image) - Number(!!a.image));

  return (
    <div className="w">
      <Reveal>
        <header className="sechd">
          <p className="kick red">Library</p>
          <h1 className="h0">Saved stories</h1>
          <p className="dek">Everything you&rsquo;ve bookmarked, kept in one place.</p>
          <p className="meta">{list.length} {list.length === 1 ? "story" : "stories"} saved</p>
        </header>
      </Reveal>
      {!first ? (
        <div className="empty">
          <span className="emptyic">
            <Icon d={ICONS.mark} />
          </span>
          <h2 className="h2">Nothing saved yet</h2>
          <p className="dek">Open any story and choose Save — it will wait for you here, on this device and, when you&rsquo;re signed in, everywhere else too.</p>
          <p className="emptycta">
            <Link className="btn solid" href="/">
              Browse the front page
            </Link>
            <Link className="btn" href="/sign-in">
              Sign in to sync
            </Link>
          </p>
        </div>
      ) : (
        <Reveal>
          <div className="g">
            <div className="c12">{first.image ? <StoryLink story={first} h="h1" opts={{ img: true, kick: true, meta: true }} /> : <StoryLink story={first} h="h1" opts={{ kick: true, meta: true }} />}</div>
          </div>
          <div className="g four">
            {rest.map((s) => (
              <div className="c3" key={s.id}>
                <StoryLink story={s} h="h3" opts={{ kick: true, meta: true, img: !!s.image, save: !!s.image }} />
              </div>
            ))}
          </div>
        </Reveal>
      )}
    </div>
  );
}
