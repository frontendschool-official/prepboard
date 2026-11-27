"use client";
import { useSyncExternalStore } from "react";

const noop = () => () => {};
export function Case() {
  const theme = useSyncExternalStore(noop,
    () => localStorage.getItem("theme") ?? "light",  // browser
    () => "light");                                   // server + hydration
  return <p className={theme}>Theme: {theme}</p>;
}
