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
  const year = 2026;
  return (
    <html lang="en">
      <body>
        <Chrome />
        <main id="m">{children}</main>
        <footer>
          <div className="w">
            <div className="foothead">
              <Link className="mast" href="/">
                Panorama
              </Link>
              <p className="dek footdek">A snapshot of everything happening right now — gathered in a single pass, told as clearly as we could.</p>
            </div>
            <nav className="fgrid" aria-label="Site index">
              <div>
                <b>News</b>
                {SECTIONS.slice(0, 3).map((n) => (
                  <Link key={n} href={`/section/${n.toLowerCase()}`}>
                    {n}
                  </Link>
                ))}
              </div>
              <div>
                <b>Ideas</b>
                {SECTIONS.slice(3).map((n) => (
                  <Link key={n} href={`/section/${n.toLowerCase()}`}>
                    {n}
                  </Link>
                ))}
              </div>
              <div>
                <b>Panorama</b>
                <Link href="/about">About</Link>
                <Link href="/saved">Saved stories</Link>
                <Link href="/account">Account</Link>
                <Link href="/sign-in">Sign in</Link>
              </div>
              <div className="footcta">
                <b>The Morning Briefing</b>
                <p>The day&rsquo;s essential stories, every weekday.</p>
                <Link className="btn solid" href="/#briefing">
                  Sign up free
                </Link>
              </div>
            </nav>
            <div className="footbar">
              <p>© {year} Panorama. A one-issue publication.</p>
              <p className="footlinks">
                <Link href="/about">About</Link>
                <Link href="/saved">Saved</Link>
                <Link href="/">Front page</Link>
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
