import type { AppProps } from "next/app";
import { Header } from "@/components/header";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Header />
      <main style={{ padding: 24, fontFamily: "system-ui" }}><Component {...pageProps} /></main>
    </>
  );
}
