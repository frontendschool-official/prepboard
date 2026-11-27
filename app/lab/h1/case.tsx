"use client";
import { useEffect, useState } from "react";

export function Case() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => setTime(new Date().toLocaleTimeString("en-IN")), []);
  return <p>Last updated: {time ?? "…"}</p>;
}
