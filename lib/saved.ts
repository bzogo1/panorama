"use client";

import { useSyncExternalStore } from "react";

const KEY = "pano-saved";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();

export function getSavedIds(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function setSavedIds(ids: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    /* ignore */
  }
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
