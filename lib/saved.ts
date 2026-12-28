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
