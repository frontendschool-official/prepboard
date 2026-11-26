"use client";

import { use, useState } from "react";

type Comment = { by: string; text: string };

// A Client Component that receives a *promise* from the server and unwraps it with use()
export function Discussion({ comments }: { comments: Promise<Comment[]> }) {
  const list = use(comments);
  const [liked, setLiked] = useState<string[]>([]);
  return (
    <div className="card">
      <h2>Discussion</h2>
      <ul>
        {list.map((c) => (
          <li key={c.by}>
            <b>{c.by}</b>: {c.text}{" "}
            <button className="link" onClick={() => setLiked((l) => [...l, c.by])}>
              {liked.includes(c.by) ? "♥ liked" : "♡ like"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
