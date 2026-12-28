"use client";

import { useEffect, useState } from "react";
import { Icon, ICONS } from "./icons";
import { toast } from "./chrome";
import { useSavedIds, setSavedIds, syncSavedId } from "@/lib/saved";

export function SaveButton({ id, block = false, iconOnly = false }: { id: string; block?: boolean; iconOnly?: boolean }) {
  const saved = useSavedIds();
  const on = saved.includes(id);
  const toggle = async () => {
    const next = !on;
    setSavedIds(next ? [...saved, id] : saved.filter((i) => i !== id));
    toast(next ? "Added to saved stories" : "Removed from saved stories");
    if (!(await syncSavedId(id, next))) {
      toast(next ? "Saved on this device — couldn't sync to your account" : "Removed here — couldn't sync to your account");
    }
  };
  if (iconOnly) {
    return (
      <button
        className={`savebtn${on ? " on" : ""}`}
        aria-label={on ? "Remove from saved stories" : "Save this story"}
        aria-pressed={on}
        title={on ? "Saved" : "Save"}
        onClick={toggle}
      >
        <Icon d={ICONS.mark} />
      </button>
    );
  }
  return (
    <button
      className={`${block ? "btn solid" : "btn"}${on ? " on" : ""}`}
      aria-pressed={on}
      onClick={toggle}
    >
      <Icon d={ICONS.mark} />
      {on ? "Saved" : "Save"}
    </button>
  );
}

function copyLink() {
  navigator.clipboard
    ?.writeText(location.href)
    .then(() => toast("Link copied"), () => toast("Copy the link from the address bar"));
}

export function ArticleTools({ id }: { id: string }) {
  const [fs, setFs] = useState(20);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const savedSize = Number(localStorage.getItem("pano-textsize"));
      if (savedSize >= 17 && savedSize <= 26) {
        setFs(savedSize);
        (document.querySelector(".body") as HTMLElement | null)?.style.setProperty("--fs", `${savedSize}px`);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);
  const resize = (d: number) => {
    const next = Math.min(26, Math.max(17, fs + d));
    setFs(next);
    localStorage.setItem("pano-textsize", String(next));
    (document.querySelector(".body") as HTMLElement | null)?.style.setProperty("--fs", `${next}px`);
  };
  return (
    <div className="tools">
      <button
        className="btn"
        onClick={() => {
          copyLink();
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        }}
      >
        <Icon d={copied ? ICONS.check : ICONS.link} />
        {copied ? "Copied" : "Copy link"}
      </button>
      <SaveButton id={id} />
      <span className="toolsz">
        <button className="btn" aria-label="Smaller text" onClick={() => resize(-2)}>
          A−
        </button>
        <button className="btn" aria-label="Larger text" onClick={() => resize(2)}>
          A+
        </button>
      </span>
    </div>
  );
}

export function ShareRail({ id }: { id: string }) {
  return (
    <div className="rail" aria-label="Article actions">
      <button className="railbtn" onClick={copyLink} aria-label="Copy link" title="Copy link">
        <Icon d={ICONS.link} />
      </button>
      <SaveButton id={id} iconOnly />
      <button
        className="railbtn"
        aria-label="Share"
        title="Share"
        onClick={() => {
          if (navigator.share) {
            navigator.share({ title: document.title, url: location.href }).catch(() => {});
          } else {
            copyLink();
          }
        }}
      >
        <Icon d={ICONS.share} />
      </button>
    </div>
  );
}

const following = (): string[] => {
  try {
    const v = JSON.parse(localStorage.getItem("pano-following") || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

export function FollowButton({ name }: { name: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => setOn(following().includes(name)));
    return () => cancelAnimationFrame(raf);
  }, [name]);
  return (
    <button
      className={`btn${on ? " on" : ""}`}
      aria-pressed={on}
      onClick={() => {
        const next = !on;
        setOn(next);
        try {
          localStorage.setItem("pano-following", JSON.stringify(next ? [...new Set([...following(), name])] : following().filter((n) => n !== name)));
        } catch {
          /* ignore */
        }
        toast(on ? `Unfollowed ${name}` : `You're following ${name}`);
      }}
    >
      {on ? (
        <>
          <Icon d={ICONS.check} /> Following
        </>
      ) : (
        "Follow"
      )}
    </button>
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
  const [solved, setSolved] = useState(false);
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
    if (n === 25) {
      setSolved(true);
      toast("Solved. Nicely done.");
    } else {
      setSolved(false);
      toast(`${n} of 25 letters are right`);
    }
  };
  const reveal = () => {
    cells.forEach((_, i) => {
      const el = document.getElementById(`sq-${i}`) as HTMLInputElement;
      if (el) {
        el.value = WORDS.join("")[i];
        el.classList.remove("no");
      }
    });
    setSolved(true);
  };
  return (
    <div className="puz">
      <div className="sq">
        {cells.map((_, i) => (
          <input
            key={i}
            id={`sq-${i}`}
            maxLength={1}
            aria-label={`Row ${Math.floor(i / 5) + 1} column ${(i % 5) + 1}`}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && i > 0 && !(e.target as HTMLInputElement).value) {
                (document.getElementById(`sq-${i - 1}`) as HTMLInputElement)?.focus();
              }
            }}
            onInput={(e) => {
              const t = e.target as HTMLInputElement;
              t.classList.remove("no");
              setSolved(false);
              if (t.value) (document.getElementById(`sq-${i + 1}`) as HTMLInputElement)?.focus();
              else if (!t.value && i > 0) (document.getElementById(`sq-${i - 1}`) as HTMLInputElement)?.focus();
            }}
          />
        ))}
      </div>
      <ol className="puzclues">
        {CLUES.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ol>
      {solved ? (
        <p className="puzdone">
          <Icon d={ICONS.check} /> Solved — see you tomorrow.
        </p>
      ) : null}
      <p className="puzbtns">
        <button className="btn solid" onClick={check}>
          Check
        </button>{" "}
        <button className="btn" onClick={reveal}>
          Reveal
        </button>
      </p>
    </div>
  );
}

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [err, setErr] = useState(false);
  if (done) {
    return (
      <p className="newsdone" role="status">
        <Icon d={ICONS.check} /> You&rsquo;re on the list — the next briefing lands in your inbox tomorrow morning.
      </p>
    );
  }
  return (
    <form
      className="newsform"
      onSubmit={(e) => {
        e.preventDefault();
        if (email.includes("@") && email.includes(".")) {
          setDone(true);
          setErr(false);
          toast("Subscribed to The Morning Briefing");
        } else {
          setErr(true);
        }
      }}
    >
      <div className="newsrow">
        <input
          className="fld"
          type="email"
          placeholder="Email address"
          aria-label="Email address"
          aria-invalid={err}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErr(false);
          }}
        />
        <button className="btn solid" type="submit">
          Sign up
        </button>
      </div>
      {err ? <p className="newserr">Enter a full email address.</p> : null}
      <p className="newsfine">Free for a week. Unsubscribe any time.</p>
    </form>
  );
}
