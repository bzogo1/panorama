import Link from "next/link";
import { story as get } from "@/lib/data";
import { StoryLink, Side, Sec, Col, Pic, Avatar, minsRead, stamp, Sparkline } from "@/components/bits";
import { Puzzle, NewsletterForm } from "@/components/widgets";
import { Reveal } from "@/components/reveal";
import { Icon, ICONS } from "@/components/icons";

const MARKETS: [string, string, string, number[]][] = [
  ["Panorama 500", "5,214.6", "+0.4%", [5120, 5148, 5139, 5161, 5190, 5178, 5214]],
  ["Coffee", "3.12", "+2.1%", [3.01, 3.05, 3.02, 3.08, 3.1, 3.09, 3.12]],
  ["Crude", "71.40", "−0.8%", [72.4, 72.1, 72.3, 71.8, 71.9, 71.5, 71.4]],
  ["Ten-year yield", "3.91%", "−0.2%", [3.94, 3.93, 3.95, 3.92, 3.93, 3.91, 3.91]],
  ["Copper", "4.38", "+0.6%", [4.3, 4.33, 4.31, 4.35, 4.34, 4.36, 4.38]],
];

const LIVE: [string, string][] = [
  ["4:10 p.m.", "Leaders say they have the votes to bring the bill forward."],
  ["2:55 p.m.", "Tenant groups ask for a longer notice period."],
  ["1:20 p.m.", "Builders back the permit timeline."],
];

export default function FrontPage() {
  const orbit = get("orbit")!;
  const popular = ["coffee", "cats", "orbit", "o4", "week", "film"]
    .map(get)
    .filter((s): s is NonNullable<typeof s> => !!s);
  const latest = ["housing", "rates", "port", "week", "border"]
    .map(get)
    .filter((s): s is NonNullable<typeof s> => !!s);
  const film = get("film")!;

  return (
    <div className="w">
      <Reveal>
        <div className="g lead">
          <div className="c6">
            <Link className="s" href={`/story/${orbit.id}`}>
              <p className="kick red">{orbit.section}</p>
              <h1 className="h0">{orbit.title}</h1>
              <p className="dek big">{orbit.dek}</p>
            </Link>
            <div className="byline">
              <Avatar name={orbit.author} />
              <p className="meta">
                By <b>{orbit.author}</b> <span className="dot" aria-hidden="true">·</span> {minsRead(orbit)}{" "}
                <span className="dot" aria-hidden="true">·</span> {stamp(orbit.id)}
              </p>
            </div>
            <ul className="rel">
              {["deep", "o3"].map((i) => {
                const s = get(i)!;
                return (
                  <li key={i}>
                    <Link href={`/story/${s.id}`}>
                      {s.title}
                      <Icon d={ICONS.arrow} />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link className="s" href={`/story/${orbit.id}`} aria-label={orbit.title}>
              <Pic k={orbit.image} />
            </Link>
            <p className="cap">A private rocket on the pad before its fueling rehearsal. <span>Illustrative photo</span></p>
          </div>

          <Col n={3}>
            <div className="livecard">
              <p className="live">Live</p>
              <Link className="s" href="/story/housing">
                <h2 className="h1">{get("housing")!.title}</h2>
                <p className="dek">{get("housing")!.dek}</p>
              </Link>
              <ol className="tl">
                {LIVE.map(([t, u]) => (
                  <li key={t}>
                    <time>{t}</time>
                    <Link href="/story/housing">{u}</Link>
                  </li>
                ))}
              </ol>
              <p className="meta livefoot">
                <Icon d={ICONS.clock} /> Live coverage · Updated moments ago
              </p>
            </div>
            <StoryLink story={get("rates")!} opts={{ kick: true, meta: true, save: true }} />
            <StoryLink story={get("port")!} h="h3" opts={{ kick: true, meta: true }} />
          </Col>

          <Col n={3}>
            <div className="ophead">
              <p className="kick">Opinion</p>
              <Link className="seeall" href="/section/opinion">
                See all
              </Link>
            </div>
            {["o1", "o2", "o3", "o4"].map((i) => {
              const s = get(i)!;
              return (
                <Link className="s opcard" href={`/story/${s.id}`} key={i}>
                  <span className="opwho">
                    <Avatar name={s.author} sm />
                    <span className="kick">{s.author}</span>
                  </span>
                  <h3 className="h2 it">{s.title}</h3>
                  <p className="dek">{s.dek}</p>
                </Link>
              );
            })}
          </Col>
        </div>
      </Reveal>

      <Reveal>
        <div className="g four">
          {["mayors", "courts", "week", "novels"].map((i) => (
            <div className="c3" key={i}>
              <StoryLink story={get(i)!} h="h3" opts={{ kick: true, meta: true, save: true }} />
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <Link className="s featimg" href="/story/film">
          <Pic k={film.image} />
          <span className="featshade">
            <span className="kick light">The Weekend Read</span>
            <span className="feattitle">{film.title}</span>
            <span className="featdek">{film.dek}</span>
            <span className="featmeta">By {film.author} · {minsRead(film)}</span>
          </span>
        </Link>
      </Reveal>

      <Reveal>
        <Sec name="World" to="/section/world">
          <div className="c8">
            <Side story={get("heritage")!} />
          </div>
          <Col n={4}>
            {["w4", "w5", "border"].map((i) => (
              <StoryLink key={i} story={get(i)!} h="h3" opts={{ kick: true, meta: true, save: true }} />
            ))}
          </Col>
        </Sec>
      </Reveal>

      <Reveal>
        <Sec name="Business" to="/section/business">
          <div className="c4">
            <div className="mktcard">
              <table>
                <caption>
                  Markets <span>5:00 p.m. ET</span>
                </caption>
                <tbody>
                  {MARKETS.map(([n, v, c, pts]) => (
                    <tr key={n}>
                      <td>{n}</td>
                      <td className="mkv">
                        <Sparkline points={pts} up={c[0] === "+"} />
                        {v}
                      </td>
                      <td className={c[0] === "+" ? "up" : "dn"}>{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <Link className="seeall mktlink" href="/section/business">
                Full markets coverage <Icon d={ICONS.arrow} />
              </Link>
            </div>
          </div>
          <div className="c8">
            <Side story={get("coffee")!} flip />
          </div>
        </Sec>
      </Reveal>

      <Reveal>
        <Sec name="Science and climate" to="/section/science">
          <div className="c4">
            <StoryLink story={get("deep")!} h="h2" opts={{ img: true, kick: true, meta: true, save: true }} />
          </div>
          <div className="c4">
            <StoryLink story={get("bloom")!} h="h2" opts={{ img: true, kick: true, meta: true, save: true }} />
          </div>
          <Col n={4}>
            {["c2", "c3"].map((i) => (
              <StoryLink key={i} story={get(i)!} opts={{ kick: true, meta: true, save: true }} />
            ))}
          </Col>
        </Sec>
      </Reveal>

      <Reveal>
        <Sec name="Culture" to="/section/culture">
          <div className="c6">
            <Side story={get("cats")!} flip />
          </div>
          <div className="c3">
            <StoryLink story={get("theater")!} h="h2" opts={{ kick: true, meta: true, save: true }} />
          </div>
          <Col n={3}>
            <StoryLink story={get("u4")!} h="h2" opts={{ kick: true, meta: true }} />
            <StoryLink story={get("u5")!} h="h2" opts={{ kick: true, meta: true }} />
          </Col>
        </Sec>
      </Reveal>

      <Reveal>
        <section className="sec trio">
          <div className="g">
            <div className="c4">
              <div className="hd">
                <h2>The Latest</h2>
              </div>
              <ol className="latest">
                {latest.map((s) => (
                  <li key={s.id}>
                    <time>{stamp(s.id)}</time>
                    <Link className="s" href={`/story/${s.id}`}>
                      <h3 className="h3">{s.title}</h3>
                    </Link>
                    <p className="meta">{s.section}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="c4">
              <div className="hd">
                <h2>Most Popular</h2>
              </div>
              <ol className="pop">
                {popular.map((s) => (
                  <li key={s.id}>
                    <Link className="s" href={`/story/${s.id}`}>
                      <h3 className="h3">{s.title}</h3>
                      <p className="meta">{s.section} · {stamp(s.id)}</p>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
            <div className="c4">
              <div className="hd">
                <h2>The Mini Square</h2>
                <span className="meta">Games</span>
              </div>
              <p className="dek">Five words, the same across and down. One grid, every day.</p>
              <Puzzle />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <div className="news" id="briefing">
          <div className="newsgrid">
            <div>
              <p className="kick red">Newsletter</p>
              <h2 className="h1">The Morning Briefing</h2>
              <p className="dek">The day&rsquo;s most important stories, every weekday.</p>
              <ul className="newsbullets">
                {["housing", "orbit", "coffee"].map((i) => {
                  const s = get(i)!;
                  return (
                    <li key={i}>
                      <span>{s.section}</span>
                      <Link href={`/story/${s.id}`}>{s.title}</Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="newscard">
              <p className="kick">Start your morning informed</p>
              <p className="dek">One email. The essential stories, in about five minutes.</p>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
