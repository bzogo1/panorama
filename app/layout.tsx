import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Chrome } from "@/components/chrome";
import { SECTIONS } from "@/lib/data";

export const metadata: Metadata = {
  title: {
    default: "Panorama",
    template: "%s — Panorama",
  },
  description: "A snapshot of everything happening right now.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Chrome />
        <main id="m">{children}</main>
        <footer>
          <div className="w">
            <Link className="mast" href="/">
              Panorama
            </Link>
            <div className="g">
              <div className="c3">
                <b>News</b>
                {SECTIONS.slice(0, 3).map((n) => (
                  <Link key={n} href={`/section/${n.toLowerCase()}`}>
                    {n}
                  </Link>
                ))}
              </div>
              <div className="c3">
                <b>Ideas</b>
                {SECTIONS.slice(3).map((n) => (
                  <Link key={n} href={`/section/${n.toLowerCase()}`}>
                    {n}
                  </Link>
                ))}
              </div>
              <div className="c3">
                <b>Panorama</b>
                <Link href="/about">About</Link>
                <Link href="/saved">Saved stories</Link>
                <Link href="/account">Account</Link>
              </div>
            </div>
            <p>
              A one-issue publication: stories were gathered and written in a single pass.
              Sources are linked on each article.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
