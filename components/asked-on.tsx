// Not interactive, so it doesn't need to be a Client Component at all.
// Format once, on the server, with an explicit locale and time zone.
const fmt = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" });

export function AskedOn({ iso }: { iso: string }) {
  const date = fmt.format(new Date(iso));
  return <p className="muted">Added on {date}</p>;
}
