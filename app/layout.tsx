import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: { default: "PrepBoard: frontend interview prep", template: "%s · PrepBoard" },
  description: "Frontend interview prep, one question at a time",
  openGraph: { siteName: "PrepBoard", type: "website" },
};

export default function RootLayout({ children, modal }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <header className="top">
          <Link href="/" className="logo">PrepBoard</Link>
          <nav>
            <Link href="/topics/react" prefetch>React</Link>
            <Link href="/topics/nextjs" prefetch>Next.js</Link>
            <Link href="/progress">Progress</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main>{children}</main>
        {modal}
      </body>
    </html>
  );
}
