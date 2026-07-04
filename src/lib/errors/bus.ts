// Tiny typed event bus connecting reportAppError to the toast
// layer and the diagnostics panel without prop drilling.

import type { ToastPayload } from "./types";

type Events = {
  toast: ToastPayload;
  /** Fired whenever the persisted record set changes. */
  recordsChanged: void;
};

type Listener<K extends keyof Events> = (payload: Events[K]) => void;

const listeners: { [K in keyof Events]: Set<Listener<K>> } = {
  toast: new Set(),
  recordsChanged: new Set(),
};

export function subscribe<K extends keyof Events>(
  event: K,
  listener: Listener<K>,
): () => void {
  listeners[event].add(listener);
  return () => listeners[event].delete(listener);
}

export function emit<K extends keyof Events>(
  event: K,
  payload: Events[K],
): void {
  for (const listener of listeners[event]) {
    try {
      listener(payload);
    } catch {
      // A bad listener must not break error reporting.
    }
  }
}
