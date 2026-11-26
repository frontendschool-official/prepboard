"use client";

import { useEffect, useState } from "react";

// Read the (non-httpOnly) display cookie in the browser, so the page stays static
export function UserBadge() {
  const [user, setUser] = useState<string | null>(null);
  useEffect(() => {
    setUser(document.cookie.match(/(?:^|; )name=([^;]+)/)?.[1] ?? "");
  }, []);
  if (user === null) return null;
  return <span className="badge">{user ? `Hi, ${user}` : "Sign in"}</span>;
}
