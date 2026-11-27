import Link from "next/link";

// Shared by pages/_app.tsx and app/layout.tsx while both routers exist
export function Header() {
  return (
    <header style={{ display: "flex", gap: 16, padding: 16, borderBottom: "1px solid #ddd" }}>
      <b>PrepBoard</b><Link href="/">Questions</Link><Link href="/progress">Progress</Link>
    </header>
  );
}
