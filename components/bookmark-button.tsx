"use client";

import { useState } from "react";

// The only part that needs state, so the only part that ships JS
export function BookmarkButton({ id }: { id: number }) {
  const [saved, setSaved] = useState(false);
  return (
    <button className="bm" aria-pressed={saved} onClick={() => setSaved(!saved)} data-id={id}>
      {saved ? "★ Saved" : "☆ Save"}
    </button>
  );
}
