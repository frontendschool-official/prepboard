"use client";
const fmt = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata",
});
export function Case() {
  const d = new Date(Date.UTC(2026, 10, 27, 20, 30));
  return <p>Mock interview: {fmt.format(d)} IST</p>;
}
