"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const signUp = mode === "sign-up";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const res = signUp
        ? await authClient.signUp.email({ email, password, name })
        : await authClient.signIn.email({ email, password });
      if (res.error) {
        setError(res.error.message || "Something went wrong. Try again.");
        return;
      }
      // Push anything saved anonymously on this device up to the new account before landing on /account
      // (which reads the server copy), so the count there matches this device.
      try {
        const local: string[] = JSON.parse(localStorage.getItem("pano-saved") || "[]");
        await Promise.allSettled(
          local.map((storyId) =>
            fetch("/api/saved", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ storyId }) })
          )
        );
      } catch {
        /* device copies stay put; /saved will retry the merge */
      }
      // Full reload so the session cookie and server components are fresh.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.href = "/account";
    } catch {
      setError("Couldn't reach Panorama. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="authcard" onSubmit={submit}>
      <p className="mast authmast">Panorama</p>
      <h1>{signUp ? "Create your account" : "Sign in"}</h1>
      <p className="sub">
        {signUp ? "Save stories and follow the paper." : "Welcome back to Panorama."}
      </p>
      <ul className="authpoints">
        <li>Save stories and pick them up anywhere</li>
        <li>Follow writers and sections you care about</li>
        <li>The Morning Briefing, every weekday</li>
      </ul>
      {signUp ? (
        <>
          <label htmlFor="name">Name</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
        </>
      ) : null}
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
        required
      />
      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete={signUp ? "new-password" : "current-password"}
        minLength={8}
        required
      />
      {error ? <p className="err">{error}</p> : null}
      <button className="btn solid" disabled={busy}>
        {busy ? "One moment…" : signUp ? "Create account" : "Sign in"}
      </button>
      <p className="alt">
        {signUp ? (
          <>
            Already have an account? <Link href="/sign-in">Sign in</Link>
          </>
        ) : (
          <>
            New here? <Link href="/sign-up">Create an account</Link>
          </>
        )}
      </p>
    </form>
  );
}
