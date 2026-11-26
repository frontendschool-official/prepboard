import { getAllIds } from "@/lib/questions";
import { QuestionDetail } from "@/components/question-detail";

export async function generateStaticParams() {
  return (await getAllIds()).map((id) => ({ id: String(id) }));
}

// The full page: what you get on refresh or a shared link
export default async function QuestionPage({ params }: PageProps<"/q/[id]">) {
  const { id } = await params;
  return <QuestionDetail id={Number(id)} />;
}
