import { Header } from "@/components/header";

// The App Router never uses _app.tsx: the root layout replaces it
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <Header />
        <main style={{ padding: 24, fontFamily: "system-ui" }}>{children}</main>
      </body>
    </html>
  );
}
