"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

export function Modal({ children }: { children: ReactNode }) {
  const router = useRouter();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && router.back();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);
  return (
    <div className="backdrop" onClick={() => router.back()}>
      <div className="dialog" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="x" aria-label="Close" onClick={() => router.back()}>×</button>
        {children}
      </div>
    </div>
  );
}
