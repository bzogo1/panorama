"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { STORIES, SECTIONS, story as getStory } from "@/lib/data";
import { authClient } from "@/lib/auth-client";
import { Icon, ICONS } from "./icons";

const sectionPath = (name: string) => `/section/${name.toLowerCase()}`;

export function toast(msg: string) {
  window.dispatchEvent(new CustomEvent("pano-toast", { detail: msg }));
}

export function Chrome() {
  const pathname = usePathname();
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");
  const [date, setDate] = useState("");
  const [mini, setMini] = useState(false);
  const [prog, setProg] = useState(0);
  const [session, setSession] = useState<{ user?: { name?: string; email?: string } } | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const current = (() => {
    const seg = pathname.split("/")[2];
    if (pathname.startsWith("/story/")) return getStory(seg)?.section ?? "";
    if (pathname.startsWith("/section/")) {
      const name = SECTIONS.find((s) => s.toLowerCase() === seg);
      return name ?? "";
    }
    if (pathname === "/saved") return "Saved";
    if (pathname === "/about") return "About";
    return "";
  })();

  useEffect(() => {
    const raf = requestAnimationFrame(() =>
      setDate(
        new Date().toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        })
      )
    );
    authClient.getSession().then(({ data }) => setSession(data));
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setMini(y > 190);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const storyPage = pathname.startsWith("/story/");
      setProg(storyPage && max > 0 ? (y / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (search) searchRef.current?.focus();
  }, [search]);

  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (h) document.getElementById(h)?.scrollIntoView();
  }, [pathname]);

  useEffect(() => {
    const onToast = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      window.setTimeout(() => setMsg(""), 2400);
    };
    window.addEventListener("pano-toast", onToast);
    return () => window.removeEventListener("pano-toast", onToast);
  }, []);

  const close = () => {
    setMenu(false);
    setSearch(false);
    setQ("");
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
  };

  const hits = q.trim()
    ? STORIES.filter((s) =>
        [s.title, s.dek, s.author, ...s.body].join(" ").toLowerCase().includes(q.trim().toLowerCase())
      ).slice(0, 8)
    : [];

  const subscribe = () => {
    const el = document.getElementById("briefing");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else router.push("/#briefing");
  };

  return (
    <>
      <div id="prog" style={{ width: `${prog}%` }} />
      <div className={`mini${mini ? " on" : ""}`}>
        <div className="w">
          <button className="ic" aria-label="Menu" onClick={() => setMenu(true)}>
            <Icon d={ICONS.menu} />
          </button>
          <Link className="mast" href="/">
            Panorama
          </Link>
          <em className="hide">{current || "Front page"}</em>
          <span className="sp" />
          <button className="ic" aria-label="Search" onClick={() => setSearch(true)}>
            <Icon d={ICONS.search} />
          </button>
          <button className="btn solid" onClick={subscribe}>
            Subscribe
          </button>
        </div>
      </div>
      <header className="w">
        <div className="bar">
          <button className="ic" aria-label="Menu" onClick={() => setMenu(true)}>
            <Icon d={ICONS.menu} />
          </button>
          <button className="ic" aria-label="Search" onClick={() => setSearch(true)}>
            <Icon d={ICONS.search} />
          </button>
          <span className="sp" />
          <button
            className="ic"
            aria-label="Light or dark"
            onClick={() => {
              const r = document.documentElement;
              const dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
              r.dataset.theme = dark ? "light" : "dark";
            }}
          >
            <Icon d={ICONS.theme} />
          </button>
          <Link className="ic" href="/saved" aria-label="Saved stories">
            <Icon d={ICONS.mark} />
          </Link>
          {session?.user ? (
            <Link className="btn" href="/account">
              {session.user.name || session.user.email}
            </Link>
          ) : (
            <Link className="btn" href="/sign-in">
              Sign in
            </Link>
          )}
          <button className="btn solid" onClick={subscribe}>
            Subscribe
          </button>
        </div>
        <div className="mh">
          <div>
            <b>{date || "\u00a0"}</b>Today&rsquo;s paper
          </div>
          <Link className="mast" href="/">
            Panorama
          </Link>
          <div>
            <b>
              Panorama 500 <span className="up">+0.4%</span>
            </b>
            41°F, clearing
          </div>
        </div>
        <nav className="nv" aria-label="Sections">
          {SECTIONS.map((s) => (
            <Link
              key={s}
              href={sectionPath(s)}
              aria-current={current === s ? "page" : undefined}
            >
              {s}
            </Link>
          ))}
        </nav>
      </header>

      {!menu && !search ? null : (
        <div
          className={`veil ${menu ? "dr" : "se"}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          onKeyDown={onKey}
        >
          {menu ? (
            <nav className="panel" aria-label="Menu">
              <button className="btn" onClick={close} style={{ marginBottom: 8 }}>
                Close
              </button>
              <Link href="/" onClick={close}>
                Front page
              </Link>
              {SECTIONS.map((s) => (
                <Link key={s} href={sectionPath(s)} onClick={close}>
                  {s}
                </Link>
              ))}
              <Link href="/saved" onClick={close}>
                Saved stories
              </Link>
              <Link href="/about" onClick={close}>
                About
              </Link>
            </nav>
          ) : (
            <div className="panel">
              <div className="in">
                <input
                  id="q"
                  ref={searchRef}
                  placeholder="Search Panorama"
                  aria-label="Search"
                  autoComplete="off"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
                <div>
                  {q.trim() && hits.length === 0 ? (
                    <p className="dek">No stories match that search.</p>
                  ) : (
                    hits.map((s) => (
                      <Link key={s.id} className="s" href={`/story/${s.id}`} onClick={close}>
                        <p className="meta">{s.section}</p>
                        <h3 className="h3">{s.title}</h3>
                      </Link>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      <div id="toast" role="status" hidden={!msg}>
        {msg}
      </div>
    </>
  );
}
