// Only allow same-origin paths. "/\\evil.com" and "//evil.com" are other sites to a browser.
export function safeNext(next: string) {
  const base = "http://prepboard.local";
  const url = new URL(next, base);
  return url.origin === base ? url.pathname + url.search : "/";
}
