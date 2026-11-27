import { revalidateTag } from "next/cache";

export async function POST() {
  revalidateTag("questions", "max");
  return Response.json({ revalidated: true });
}
