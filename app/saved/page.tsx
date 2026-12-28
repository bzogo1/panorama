"use client";

import { useEffect, useState } from "react";
import { STORIES } from "@/lib/data";
import { StoryLink } from "@/components/bits";
import { getSavedIds as getSaved } from "@/lib/saved";
import { authClient } from "@/lib/auth-client";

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

  if (ids === null) return <div className="w" />;
  const list = ids.map((id) => STORIES.find((s) => s.id === id)).filter((s): s is NonNullable<typeof s> => !!s);
  const [first, ...rest] = [...list].sort((a, b) => Number(!!b.image) - Number(!!a.image));

  return (
    <div className="w">
      <h1 className="h0" style={{ padding: "36px 0 24px" }}>
        Saved stories
      </h1>
      {!first ? (
        <p className="dek">Nothing saved yet. Open a story and choose Save.</p>
      ) : (
        <>
          <div className="g">
            <div className="c12">{first.image ? <StoryLink story={first} h="h1" opts={{ img: true }} /> : <StoryLink story={first} h="h1" />}</div>
          </div>
          <div className="g four">
            {rest.map((s) => (
              <div className="c3" key={s.id}>
                <StoryLink story={s} h="h3" />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
