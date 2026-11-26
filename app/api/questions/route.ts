import { getQuestions } from "@/lib/questions";

// A public, read-only API for mobile apps and partners
export async function GET(request: Request) {
  const topic = new URL(request.url).searchParams.get("topic") ?? undefined;
  const questions = await getQuestions(topic); // cached with "use cache" + tags
  return Response.json(
    { count: questions.length, questions: questions.map(({ id, topic, title, level }) => ({ id, topic, title, level })) },
    { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
  );
}
