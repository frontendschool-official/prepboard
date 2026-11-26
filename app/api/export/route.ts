import { getQuestions } from "@/lib/questions";
import { connection } from "next/server";

// Stream a CSV row by row instead of building it all in memory
export async function GET() {
  await connection(); // always run at request time
  const questions = await getQuestions();
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(encoder.encode("id,topic,level,title\n"));
      for (const q of questions) {
        await new Promise((r) => setTimeout(r, 100)); // pretend: each row needs a lookup
        controller.enqueue(encoder.encode(`${q.id},${q.topic},${q.level},"${q.title.replaceAll('"', '""')}"\n`));
      }
      controller.close();
    },
  });
  return new Response(stream, { headers: { "Content-Type": "text/csv; charset=utf-8" } });
}
