"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { STORIES, SECTIONS, story as getStory } from "@/lib/data";
import { authClient } from "@/lib/auth-client";
import { Icon, ICONS } from "./icons";
import { stamp } from "./bits";

const sectionPath = (name: string) => `/section/${name.toLowerCase()}`;

export function toast(msg: string) {
  window.dispatchEvent(new CustomEvent("pano-toast", { detail: msg }));
}

const TICKER: [string, string][] = [
  ["housing", "Live: lawmakers strike a late-night housing deal — follow the vote"],
  ["orbit", "Private rocket clears a key test, opening a new race to orbit"],
  ["coffee", "Your morning coffee is about to cost more. Again."],
  ["rates", "Central bank holds rates and signals patience"],
  ["border", "Two neighbors reopen a crossing after nine years"],
];

const TRENDING = ["Housing bill", "Rocket test", "Coffee prices", "The four-day week", "Port strike"];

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
  const [tick, setTick] = useState(0);
  const [tickHold, setTickHold] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [session, setSession] = useState<{ user?: { name?: string; email?: string } } | null>(null);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const r = document.documentElement;
      setDark(r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches);
    });
    return () => cancelAnimationFrame(raf);
  }, []);
  const toggleTheme = () => {
    const r = document.documentElement;
    const next = !(r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches);
    r.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem("pano-theme", r.dataset.theme);
    } catch {
      /* ignore */
    }
    setDark(next);
  };
  const searchRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  const current = (() => {
    const seg = pathname.split("/")[2];
    if (pathname.startsWith("/story/")) return getStory(seg)?.section ?? "";
    if (pathname.startsWith("/section/")) {
      const name = SECTIONS.find((s) => s.toLowerCase() === seg);
      return name ?? "";
    }
    if (pathname === "/saved") return "Saved";
    if (pathname === "/about") return "About";
    if (pathname === "/account") return "Account";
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
      setShowTop(y > 800);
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
      window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setMsg(""), 2400);
    };
    window.addEventListener("pano-toast", onToast);
    return () => window.removeEventListener("pano-toast", onToast);
  }, []);

  useEffect(() => {
    if (tickHold) return;
    const t = window.setInterval(() => setTick((n) => (n + 1) % TICKER.length), 4500);
    return () => window.clearInterval(t);
  }, [tickHold]);

  const close = () => {
    setMenu(false);
    setSearch(false);
    setQ("");
  };

  useEffect(() => {
    const open = menu || search;
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menu, search]);

  const hits = q.trim()
    ? STORIES.filter((s) =>
        [s.title, s.dek, s.author, s.section, ...s.body].join(" ").toLowerCase().includes(q.trim().toLowerCase())
      ).slice(0, 8)
    : [];

  const popular = ["coffee", "cats", "orbit", "week", "film"]
    .map(getStory)
    .filter((s): s is NonNullable<typeof s> => !!s);

  const subscribe = () => {
    close();
    const el = document.getElementById("briefing");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else router.push("/#briefing");
  };

  const [tickId, tickText] = TICKER[tick];

  return (
    <>
      <div id="prog" style={{ width: `${prog}%` }} />
      <div className={`mini${mini ? " on" : ""}`} aria-hidden={!mini}>
        <div className="w minirow">
          <button className="ic" aria-label="Menu" onClick={() => setMenu(true)} tabIndex={mini ? 0 : -1}>
            <Icon d={ICONS.menu} />
          </button>
          <Link className="mast" href="/" tabIndex={mini ? 0 : -1}>
            Panorama
          </Link>
          <em className="hide">{current || "Front page"}</em>
          <span className="sp" />
          <button className="ic" aria-label="Search" onClick={() => setSearch(true)} tabIndex={mini ? 0 : -1}>
            <Icon d={ICONS.search} />
          </button>
          <Link className="ic hide" href="/saved" aria-label="Saved stories" tabIndex={mini ? 0 : -1}>
            <Icon d={ICONS.mark} />
          </Link>
          <button className="btn solid" onClick={subscribe} tabIndex={mini ? 0 : -1}>
            Subscribe
          </button>
        </div>
        <nav className="subnav" aria-label="Sections">
          <div className="w">
            {SECTIONS.map((s) => (
              <Link key={s} href={sectionPath(s)} aria-current={current === s ? "page" : undefined} tabIndex={mini ? 0 : -1}>
                {s}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      <header className="w" id="top">
        <div className="bar">
          <button className="ic" aria-label="Menu" onClick={() => setMenu(true)}>
            <Icon d={ICONS.menu} />
          </button>
          <button className="ic" aria-label="Search" onClick={() => setSearch(true)}>
            <Icon d={ICONS.search} />
          </button>
          <span className="sp" />
          <button className="ic" aria-label="Light or dark" aria-pressed={dark} onClick={toggleTheme}>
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
        <div
          className="ticker"
          onMouseEnter={() => setTickHold(true)}
          onMouseLeave={() => setTickHold(false)}
        >
          <span className="ticklabel">
            <span className="tickdot" aria-hidden="true" />
            Latest
          </span>
          <Link key={tick} className="tickitem" href={`/story/${tickId}`}>
            {tickText}
          </Link>
          <span className="tickmeta hide">
            <Icon d={ICONS.clock} /> Updated {stamp(tickId)}
          </span>
        </div>
      </header>

      {!menu && !search ? null : (
        <div
          className={`veil ${menu ? "dr" : "se"}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          {menu ? (
            <nav className="panel drpanel" aria-label="Menu">
              <div className="drhead">
                <span className="mast small">Panorama</span>
                <button className="ic" onClick={close} aria-label="Close menu">
                  <Icon d={ICONS.close} />
                </button>
              </div>
              <Link href="/" onClick={close} className="drfront">
                Front page
              </Link>
              <p className="drsec">Sections</p>
              {SECTIONS.map((s) => (
                <Link key={s} href={sectionPath(s)} onClick={close} className="drrow">
                  <span>{s}</span>
                  <span className="meta">{STORIES.filter((x) => x.section === s).length} stories</span>
                </Link>
              ))}
              <p className="drsec">More from Panorama</p>
              <Link href="/saved" onClick={close}>
                Saved stories
              </Link>
              <Link href="/about" onClick={close}>
                About
              </Link>
              {session?.user ? (
                <Link href="/account" onClick={close}>
                  Account
                </Link>
              ) : (
                <Link href="/sign-in" onClick={close}>
                  Sign in
                </Link>
              )}
              <div className="drcta">
                <p className="kick">The Morning Briefing</p>
                <p className="dek">The day&rsquo;s essential stories, every weekday morning.</p>
                <button className="btn solid" onClick={subscribe}>
                  Subscribe free
                </button>
              </div>
            </nav>
          ) : (
            <div className="panel sepanel">
              <div className="in">
                <div className="sehead">
                  <input
                    id="q"
                    ref={searchRef}
                    placeholder="Search Panorama"
                    aria-label="Search"
                    autoComplete="off"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && hits[0]) {
                        router.push(`/story/${hits[0].id}`);
                        close();
                      }
                    }}
                  />
                  <button className="ic" onClick={close} aria-label="Close search">
                    <Icon d={ICONS.close} />
                  </button>
                </div>
                {!q.trim() ? (
                  <div className="seempty">
                    <p className="kick">Popular right now</p>
                    {popular.map((s) => (
                      <Link key={s.id} className="s serow" href={`/story/${s.id}`} onClick={close}>
                        <p className="meta red">{s.section}</p>
                        <h3 className="h3">{s.title}</h3>
                      </Link>
                    ))}
                    <p className="kick sectop">Trending searches</p>
                    <div className="chips">
                      {TRENDING.map((t) => (
                        <button key={t} className="chip" onClick={() => setQ(t.split(" ")[0])}>
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="meta semeta">
                      {hits.length} {hits.length === 1 ? "result" : "results"} for &ldquo;{q.trim()}&rdquo; — press Enter for the first
                    </p>
                    {hits.length === 0 ? (
                      <p className="dek">No stories match that search. Try fewer words.</p>
                    ) : (
                      hits.map((s) => (
                        <Link key={s.id} className="s serow" href={`/story/${s.id}`} onClick={close}>
                          <p className="meta red">{s.section} · {stamp(s.id)}</p>
                          <h3 className="h3">{s.title}</h3>
                          <p className="dek">{s.dek}</p>
                        </Link>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
      <div id="toast" role="status" hidden={!msg}>
        {msg ? <Icon d={ICONS.check} /> : null}
        {msg}
      </div>
      <button
        className={`totop${showTop && !menu && !search ? " on" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <Icon d={ICONS.up} />
      </button>
    </>
  );
}

/** Footer account link follows the session instead of offering Account and Sign in at once. */
export function FooterAuthLinks() {
  const pathname = usePathname();
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    authClient.getSession().then(({ data }) => setSignedIn(!!data?.user));
  }, [pathname]);
  return signedIn ? <Link href="/account">Account</Link> : <Link href="/sign-in">Sign in</Link>;
}
