import { revalidateTag } from "next/cache";

// Called by a CMS webhook when content changes outside our app
export async function POST(request: Request) {
  const { tag, secret } = await request.json();
  if (secret !== process.env.REVALIDATE_SECRET) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidateTag(tag, "max"); // stale-while-revalidate
  return Response.json({ ok: true, tag });
}
