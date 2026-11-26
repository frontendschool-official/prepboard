import { cookies } from "next/headers";
import { navigation } from "next/cache";

// Per-user and expensive: your private notes for a topic
export async function TopicNotes({ slug }: { slug: string }) {
  await navigation(); // don't render this in prefetches: only when the user actually navigates
  const user = (await cookies()).get("user")?.value ?? "guest";
  console.log(`[render] TopicNotes(${slug}) for ${user}`);
  await new Promise((r) => setTimeout(r, 400)); // pretend: load + render notes
  return (
    <div className="card">
      <h2>Your notes</h2>
      <p className="muted">3 notes for {slug}, last edited yesterday</p>
    </div>
  );
}
