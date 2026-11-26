"use client";

import { useState } from "react";

export function TopicSearch() {
  const [q, setQ] = useState("");
  return (
    <label className="search">
      <span>Search topics</span>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “cache”…" />
      {q && <small>Searching for “{q}” (we wire this up in EP 6)</small>}
    </label>
  );
}
