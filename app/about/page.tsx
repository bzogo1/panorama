import type { Metadata } from "next";
import Link from "next/link";
import { STORIES, SECTIONS } from "@/lib/data";
import { Avatar } from "@/components/bits";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const authors = [...new Set(STORIES.map((s) => s.author))].sort();
  return (
    <div className="w">
      <div className="art about">
        <p className="kick red" style={{ textAlign: "center" }}>About</p>
        <h1 style={{ textAlign: "center" }}>About Panorama</h1>
        <p className="dek big" style={{ textAlign: "center" }}>
          A single issue: one wide sweep across the news, gathered and written in a single pass.
        </p>
        <div className="body dropcap">
          <p>
            Panorama is a single issue: one wide sweep across the news, gathered and written in a
            single pass. Every story links back to the reporting it was built from.
          </p>
          <p>
            There is no rolling deadline and no tomorrow&rsquo;s paper. What you are reading is a
            snapshot — the shape of the moment, fixed in place.
          </p>
          <p>
            We publish in {SECTIONS.join(", ").toLowerCase()} — {STORIES.length} stories in this
            issue — and we try to write every one as if a careful reader were looking over our
            shoulder. If a claim here is wrong, the correction belongs in the open.
          </p>
        </div>

        <div className="aboutstats">
          <div>
            <b>{STORIES.length}</b>
            <span>Stories in this issue</span>
          </div>
          <div>
            <b>{SECTIONS.length}</b>
            <span>Sections</span>
          </div>
          <div>
            <b>{authors.length}</b>
            <span>Bylines</span>
          </div>
        </div>

        <section className="mastlist">
          <div className="hd">
            <h2>Contributors</h2>
          </div>
          <ul>
            {authors.map((a) => (
              <li key={a}>
                <Avatar name={a} sm />
                <span>
                  <b>{a}</b>
                  <span className="meta" style={{ marginTop: 0 }}>
                    {[...new Set(STORIES.filter((s) => s.author === a).map((s) => s.section))].join(" · ")}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="aboutcta">
            <Link className="btn solid" href="/">
              Read the front page
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
