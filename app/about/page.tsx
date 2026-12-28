import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="art">
      <h1>About Panorama</h1>
      <div className="body">
        <p>
          Panorama is a single issue: one wide sweep across the news, gathered and written in a
          single pass. Every story links back to the reporting it was built from.
        </p>
        <p>
          There is no rolling deadline and no tomorrow&rsquo;s paper. What you are reading is a
          snapshot — the shape of the moment, fixed in place.
        </p>
      </div>
    </div>
  );
}
