import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrepBoard",
  description: "Frontend interview prep, one question at a time",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <header className="top">
          <Link href="/" className="logo">PrepBoard</Link>
          <nav>
            <Link href="/topics/react">React</Link>
            <Link href="/topics/nextjs">Next.js</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
