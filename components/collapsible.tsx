"use client";

import { useState, type ReactNode } from "react";

// A Client Component that receives server-rendered children
export function Collapsible({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="coll">
      <button className="link" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"} {label}
      </button>
      {open && children}
    </div>
  );
}
