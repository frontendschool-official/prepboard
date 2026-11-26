import { Suspense } from "react";
import { getAllIds, getQuestion } from "@/lib/questions";
import { QuestionDetail } from "@/components/question-detail";
import { QuestionExtras } from "@/components/question-extras";
import { Greeting } from "@/components/greeting";

export async function generateStaticParams() {
  return (await getAllIds()).map((id) => ({ id: String(id) }));
}

export default function QuestionPage({ params }: PageProps<"/q/[id]">) {
  return (
    <>
      <Suspense fallback={null}>
        <Greeting />
      </Suspense>
      <Suspense fallback={<p className="muted">Loading question…</p>}>
        <Question params={params} />
      </Suspense>
    </>
  );
}

async function Question({ params }: { params: PageProps<"/q/[id]">["params"] }) {
  const { id } = await params;
  const q = await getQuestion(Number(id));
  return (
    <>
      <QuestionDetail id={Number(id)} />
      <Suspense fallback={<div className="card skel">Loading your attempts and the discussion…</div>}>
        <QuestionExtras id={Number(id)} topic={q?.topic ?? ""} />
      </Suspense>
    </>
  );
}
