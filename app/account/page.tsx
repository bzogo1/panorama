import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { sql } from "@/lib/db";
import { SignOutButton } from "@/components/sign-out";

export const metadata: Metadata = { title: "Account" };

async function Account() {
  const { data: session } = await auth.getSession();
  if (!session?.user) redirect("/sign-in");
  const u = session.user as { id?: string; name?: string; email?: string; createdAt?: string | Date };

  let saved = 0;
  try {
    const rows = (await sql`SELECT count(*)::int AS n FROM saved_stories WHERE user_id = ${u.id}`) as { n: number }[];
    saved = rows[0]?.n ?? 0;
  } catch {
    /* table may not exist yet */
  }

  const initials = (u.name || u.email || "?")
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
  const since = u.createdAt
    ? new Date(u.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    : null;

  return (
    <div className="w">
      <div className="acct">
        <span className="acct-av">{initials}</span>
        <h1 className="acct-name">{u.name || "Reader"}</h1>
        <p className="acct-email">{u.email}</p>
        <div className="acct-stats">
          <div>
            <b>{saved}</b>
            <span>saved {saved === 1 ? "story" : "stories"}</span>
          </div>
          {since ? (
            <div>
              <b>Since</b>
              <span>{since}</span>
            </div>
          ) : null}
        </div>
        <div className="acct-actions">
          <Link className="btn solid" href="/saved">
            Read saved stories
          </Link>
          <SignOutButton />
        </div>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense>
      <Account />
    </Suspense>
  );
}
