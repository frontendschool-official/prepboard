import { getSession } from "@/lib/db";
export async function Greeting() {
  const s = await getSession();
  return <p className="muted">Signed in as {s.name}</p>;
}
