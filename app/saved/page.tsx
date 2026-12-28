"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { STORIES } from "@/lib/data";
import { StoryLink } from "@/components/bits";
import { getSavedIds as getSaved, mergeWithRemote, setSavedIds, useSavedIds } from "@/lib/saved";
import { Icon, ICONS } from "@/components/icons";
import { Reveal } from "@/components/reveal";

export default function SavedPage() {
  const [ids, setIds] = useState<string[] | null>(null);
  const [signedIn, setSignedIn] = useState(false);
  const localSaved = useSavedIds();
  useEffect(() => {
    let live = true;
    mergeWithRemote()
      .then(({ ids: merged, signedIn: isIn }) => {
        if (!live) return;
        setSignedIn(isIn);
        // Keep the device copy in step with the account copy (remote-only saves included).
        if (isIn) setSavedIds(merged);
        setIds(merged);
      })
      .catch(() => {
        if (live) setIds(getSaved());
      });
    return () => {
      live = false;
    };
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
  // Post-merge the device list mirrors the merged list, and unsaving a card here should drop it from the page at once.
  const list = localSaved.map((id) => STORIES.find((s) => s.id === id)).filter((s): s is NonNullable<typeof s> => !!s);
  const [first, ...rest] = [...list].sort((a, b) => Number(!!b.image) - Number(!!a.image));

  return (
    <div className="w">
      <Reveal>
        <header className="sechd">
          <p className="kick red">Library</p>
          <h1 className="h0">Saved stories</h1>
          <p className="dek">Everything you&rsquo;ve bookmarked, kept in one place.</p>
          <p className="meta">
            {list.length} {list.length === 1 ? "story" : "stories"} saved
            {signedIn ? " · Synced to your account" : " · Saved on this device"}
          </p>
        </header>
      </Reveal>
      {!first ? (
        <div className="empty">
          <span className="emptyic">
            <Icon d={ICONS.mark} />
          </span>
          <h2 className="h2">Nothing saved yet</h2>
          <p className="dek">
            {signedIn
              ? "Open any story and choose Save — it will wait for you here and sync to your account on every device."
              : "Open any story and choose Save — it will wait for you here on this device, and everywhere else once you sign in."}
          </p>
          <p className="emptycta">
            <Link className="btn solid" href="/">
              Browse the front page
            </Link>
            {signedIn ? (
              <Link className="btn" href="/account">
                View your account
              </Link>
            ) : (
              <Link className="btn" href="/sign-in">
                Sign in to sync
              </Link>
            )}
          </p>
        </div>
      ) : (
        <Reveal>
          <div className="g">
            <div className="c12">{first.image ? <StoryLink story={first} h="h1" opts={{ img: true, kick: true, meta: true, save: true }} /> : <StoryLink story={first} h="h1" opts={{ kick: true, meta: true, save: true }} />}</div>
          </div>
          <div className="g four">
            {rest.map((s) => (
              <div className="c3" key={s.id}>
                <StoryLink story={s} h="h3" opts={{ kick: true, meta: true, img: !!s.image, save: true }} />
              </div>
            ))}
          </div>
        </Reveal>
      )}
    </div>
  );
}
