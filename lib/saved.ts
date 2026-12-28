"use client";

import { useSyncExternalStore } from "react";

const KEY = "pano-saved";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cachedVal: string[] = EMPTY;

export function getSavedIds(): string[] {
  try {
    const raw = localStorage.getItem(KEY) || "[]";
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      const v = JSON.parse(raw);
      cachedVal = Array.isArray(v) && v.length ? v : EMPTY;
    }
    return cachedVal;
  } catch {
    return EMPTY;
  }
}

export function setSavedIds(ids: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    /* ignore */
  }
  cachedRaw = null;
  listeners.forEach((f) => f());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
}

export function useSavedIds(): string[] {
  return useSyncExternalStore(subscribe, getSavedIds, () => EMPTY);
}

/** Signed-out clears the device copy so one reader's saves never leak into the next account on this browser. */
export function clearSavedIds() {
  setSavedIds([]);
}

// --- Server sync (one shared session lookup instead of one per SaveButton) ---

let sessionPromise: Promise<string | null> | null = null;

export function sessionUserId(): Promise<string | null> {
  sessionPromise ??= import("./auth-client")
    .then(({ authClient }) => authClient.getSession())
    .then(({ data }) => data?.user?.id ?? null)
    .catch(() => null);
  return sessionPromise;
}

export function clearSessionCache() {
  sessionPromise = null;
}

async function syncOne(method: "POST" | "DELETE", storyId: string): Promise<boolean> {
  try {
    const res = await fetch("/api/saved", {
      method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ storyId }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** Push a single save/remove to the account. Returns false when sync failed (caller decides the message). */
export async function syncSavedId(storyId: string, saved: boolean): Promise<boolean> {
  if (!(await sessionUserId())) return true; // anonymous: device-only is fine, nothing to sync
  return syncOne(saved ? "POST" : "DELETE", storyId);
}

/** Merge device + account copies: pushes device-only ids up, returns the union. */
export async function mergeWithRemote(): Promise<{ ids: string[]; signedIn: boolean }> {
  const local = getSavedIds();
  if (!(await sessionUserId())) return { ids: local, signedIn: false };
  try {
    const res = await fetch("/api/saved");
    if (!res.ok) return { ids: local, signedIn: true };
    const { ids: remote } = (await res.json()) as { ids?: string[] };
    const remoteIds = Array.isArray(remote) ? remote : [];
    const merged = [...new Set([...remoteIds, ...local])];
    // Anything saved on this device before sign-in only exists locally until pushed.
    await Promise.allSettled(local.filter((id) => !remoteIds.includes(id)).map((id) => syncOne("POST", id)));
    return { ids: merged, signedIn: true };
  } catch {
    return { ids: local, signedIn: true };
  }
}
