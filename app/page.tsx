import Link from "next/link";
import { story as get } from "@/lib/data";
import { StoryLink, Side, Sec, Col, Pic } from "@/components/bits";
import { Puzzle, NewsletterForm } from "@/components/widgets";
import { Reveal } from "@/components/reveal";

const MARKETS: [string, string, string][] = [
  ["Panorama 500", "5,214.6", "+0.4%"],
  ["Coffee", "3.12", "+2.1%"],
  ["Crude", "71.40", "−0.8%"],
  ["Ten-year yield", "3.91%", "−0.2%"],
  ["Copper", "4.38", "+0.6%"],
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

  return (
    <div className="w">
      <Reveal>
      <div className="g lead">
        <div className="c6">
          <Link className="s" href={`/story/${orbit.id}`}>
            <h1 className="h0">{orbit.title}</h1>
            <p className="dek big">{orbit.dek}</p>
          </Link>
          <ul className="rel">
            {["deep", "o3"].map((i) => {
              const s = get(i)!;
              return (
                <li key={i}>
                  <Link href={`/story/${s.id}`}>{s.title}</Link>
                </li>
              );
            })}
          </ul>
          <Link className="s" href={`/story/${orbit.id}`}>
            <Pic k={orbit.image} />
          </Link>
          <p className="cap">Illustrative photo</p>
        </div>
        <Col n={3}>
          <div>
            <p className="live">Live</p>
            <Link className="s" href="/story/housing">
              <h2 className="h1">{get("housing")!.title}</h2>
            </Link>
            <ol className="tl" style={{ marginLeft: 4 }}>
              {LIVE.map(([t, u]) => (
                <li key={t}>
                  <time>{t}</time>
                  {u}
                </li>
              ))}
            </ol>
          </div>
          <StoryLink story={get("rates")!} />
          <StoryLink story={get("port")!} h="h3" />
        </Col>
        <Col n={3}>
          <p className="kick">Opinion</p>
          {["o1", "o2", "o3", "o4"].map((i) => (
            <StoryLink key={i} story={get(i)!} h="h2" opts={{ it: true, name: true, noDek: true }} />
          ))}
        </Col>
      </div>
      </Reveal>

      <Reveal>
      <div className="g four">
        {["mayors", "courts", "week", "novels"].map((i) => (
          <div className="c3" key={i}>
            <StoryLink story={get(i)!} h="h3" />
          </div>
        ))}
      </div>
      </Reveal>

      <Reveal>
      <Link className="s feat" href="/story/film">
        <p className="kick">The Weekend Read</p>
        <h2>{get("film")!.title}</h2>
        <p className="dek">{get("film")!.dek}</p>
        <p className="meta">By {get("film")!.author}</p>
      </Link>
      </Reveal>

      <Reveal><Sec name="World" to="/section/world">
        <div className="c8">
          <Side story={get("heritage")!} />
        </div>
        <Col n={4}>
          {["w4", "w5", "border"].map((i) => (
            <StoryLink key={i} story={get(i)!} h="h3" />
          ))}
        </Col>
      </Sec></Reveal>

      <Reveal><Sec name="Business" to="/section/business">
        <div className="c4">
          <table>
            <caption>Markets</caption>
            <tbody>
              {MARKETS.map(([n, v, c]) => (
                <tr key={n}>
                  <td>{n}</td>
                  <td>{v}</td>
                  <td className={c[0] === "+" ? "up" : "dn"}>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="c8">
          <Side story={get("coffee")!} flip />
        </div>
      </Sec></Reveal>

      <Reveal><Sec name="Science and climate" to="/section/science">
        <div className="c4">
          <StoryLink story={get("deep")!} h="h2" opts={{ img: true }} />
        </div>
        <div className="c4">
          <StoryLink story={get("bloom")!} h="h2" opts={{ img: true }} />
        </div>
        <Col n={4}>
          {["c2", "c3"].map((i) => (
            <StoryLink key={i} story={get(i)!} />
          ))}
        </Col>
      </Sec></Reveal>

      <Reveal><Sec name="Culture" to="/section/culture">
        <div className="c6">
          <Side story={get("cats")!} flip />
        </div>
        <div className="c3">
          <StoryLink story={get("theater")!} h="h2" opts={{ it: true }} />
        </div>
        <Col n={3}>
          {["u4", "u5"].map((i) => (
            <StoryLink key={i} story={get(i)!} h="h2" opts={{ it: true }} />
          ))}
        </Col>
      </Sec></Reveal>

      <Reveal>
      <section className="sec">
        <div className="g">
          <div className="c8">
            <div className="hd">
              <h2>Most popular</h2>
            </div>
            <ol className="pop">
              {popular.map((s) => (
                <li key={s.id}>
                  <Link className="s" href={`/story/${s.id}`}>
                    <h3 className="h3">{s.title}</h3>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
          <div className="c4">
            <div className="hd">
              <h2>The Mini Square</h2>
            </div>
            <p className="dek">Five words, the same across and down.</p>
            <Puzzle />
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <div className="news" id="briefing">
        <div>
          <h2 className="h1">The Morning Briefing</h2>
          <p className="dek">The day&rsquo;s most important stories, every weekday.</p>
        </div>
        <NewsletterForm />
      </div>
      </Reveal>
    </div>
  );
}
