"use client";

import { useOptimistic, useState, startTransition } from "react";
import { toggleBookmark } from "@/app/bookmarks/actions";

// Show the new state immediately, roll back if the server says no
export function BookmarkButton({ id, initial = false }: { id: number; initial?: boolean }) {
  const [saved, setSaved] = useState(initial);
  const [optimisticSaved, setOptimisticSaved] = useOptimistic(saved);

  function onClick() {
    startTransition(async () => {
      setOptimisticSaved(!saved);
      // load the confetti library only when someone actually saves
      if (!saved) import("canvas-confetti").then((m) => m.default({ particleCount: 40, spread: 50 }));
      const res = await toggleBookmark(id, !saved);
      if (res.ok) setSaved(res.saved);
    });
  }

  return (
    <button className="bm" aria-pressed={optimisticSaved} onClick={onClick} data-id={id}>
      {optimisticSaved ? "★ Saved just now" : "☆ Save"}
    </button>
  );
}
