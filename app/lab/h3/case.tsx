"use client";
import { useSyncExternalStore } from "react";

const noop = () => () => {};
export function Case() {
  const isBrowser = useSyncExternalStore(noop, () => true, () => false);
  return <p>{isBrowser ? "Welcome back!" : "Loading…"}</p>;
}
