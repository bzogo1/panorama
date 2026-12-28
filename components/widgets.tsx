"use client";

import { useEffect, useState } from "react";
import { Icon, ICONS } from "./icons";
import { toast } from "./chrome";
import { authClient } from "@/lib/auth-client";

const KEY = "pano-saved";

export function getSaved(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function SaveButton({ id, block = false }: { id: string; block?: boolean }) {
  const [on, setOn] = useState(false);
  const [uid, setUid] = useState<string | null>(null);
  useEffect(() => {
    setOn(getSaved().includes(id));
    authClient.getSession().then(({ data }) => setUid(data?.user?.id ?? null));
  }, [id]);
  return (
    <button
      className={block ? "btn solid" : "btn"}
      onClick={() => {
        const l = getSaved();
        const next = !l.includes(id);
        try {
          localStorage.setItem(KEY, JSON.stringify(next ? [...l, id] : l.filter((i) => i !== id)));
        } catch {
          /* ignore */
        }
        setOn(next);
        toast(next ? "Added to saved stories" : "Removed from saved stories");
        if (uid) {
          fetch("/api/saved", {
            method: next ? "POST" : "DELETE",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ storyId: id }),
          }).catch(() => {});
        }
      }}
    >
      <Icon d={ICONS.mark} />
      {on ? "Saved" : "Save"}
    </button>
  );
}

export function ArticleTools({ id }: { id: string }) {
  const [fs, setFs] = useState(20);
  const resize = (d: number) => {
    const next = Math.min(26, Math.max(17, fs + d));
    setFs(next);
    (document.querySelector(".body") as HTMLElement | null)?.style.setProperty("--fs", `${next}px`);
  };
  return (
    <div className="tools">
      <button
        className="btn"
        onClick={() => {
          navigator.clipboard
            ?.writeText(location.href)
            .then(() => toast("Link copied"), () => toast("Copy the link from the address bar"));
        }}
      >
        <Icon d={ICONS.link} />
        Copy link
      </button>
      <SaveButton id={id} />
      <button className="btn" aria-label="Smaller text" onClick={() => resize(-2)}>
        A−
      </button>
      <button className="btn" aria-label="Larger text" onClick={() => resize(2)}>
        A+
      </button>
    </div>
  );
}

const WORDS = ["HEART", "EMBER", "ABUSE", "RESIN", "TREND"];
const CLUES = [
  "It can skip a beat.",
  "A fire’s last glow.",
  "Misuse.",
  "Sticky stuff from a pine.",
  "What a chart may show.",
];

export function Puzzle() {
  const cells = Array.from({ length: 25 });
  const check = () => {
    const vals = cells.map((_, i) => (document.getElementById(`sq-${i}`) as HTMLInputElement)?.value.toUpperCase() || "");
    const answer = WORDS.join("");
    let n = 0;
    const bad: number[] = [];
    vals.forEach((v, i) => {
      const ok = v === answer[i];
      if (ok) n++;
      else if (v) bad.push(i);
    });
    bad.forEach((i) => {
      const el = document.getElementById(`sq-${i}`) as HTMLInputElement;
      el?.classList.add("no");
    });
    cells.forEach((_, i) => {
      const el = document.getElementById(`sq-${i}`) as HTMLInputElement;
      if (el && !bad.includes(i) && vals[i]) el.classList.remove("no");
    });
    toast(n === 25 ? "Solved. Nicely done." : `${n} of 25 letters are right`);
  };
  const reveal = () => {
    cells.forEach((_, i) => {
      const el = document.getElementById(`sq-${i}`) as HTMLInputElement;
      if (el) {
        el.value = WORDS.join("")[i];
        el.classList.remove("no");
      }
    });
  };
  return (
    <>
      <div className="sq">
        {cells.map((_, i) => (
          <input
            key={i}
            id={`sq-${i}`}
            maxLength={1}
            aria-label={`Row ${Math.floor(i / 5) + 1} column ${(i % 5) + 1}`}
            onInput={(e) => {
              const t = e.target as HTMLInputElement;
              if (t.value) (document.getElementById(`sq-${i + 1}`) as HTMLInputElement)?.focus();
            }}
          />
        ))}
      </div>
      <p className="meta">
        {CLUES.map((c, i) => `${i + 1} ${c}`).join(" ")}
      </p>
      <p style={{ marginTop: 12 }}>
        <button className="btn solid" onClick={check}>
          Check
        </button>{" "}
        <button className="btn" onClick={reveal}>
          Reveal
        </button>
      </p>
    </>
  );
}

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  return (
    <div>
      <input
        className="fld"
        type="email"
        placeholder="Email address"
        aria-label="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button
        className="btn solid"
        style={{ marginLeft: 8 }}
        onClick={() =>
          toast(email && email.includes("@") ? "This is a demo, so nothing was sent" : "Enter a full email address")
        }
      >
        Sign up
      </button>
    </div>
  );
}
