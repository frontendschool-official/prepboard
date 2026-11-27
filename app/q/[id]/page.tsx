import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllIds, getQuestion } from "@/lib/questions";
import { QuestionDetail } from "@/components/question-detail";
import { QuestionExtras } from "@/components/question-extras";
import { Greeting } from "@/components/greeting";
import { getSession, getAttempts } from "@/lib/db";

export async function generateMetadata({ params }: PageProps<"/q/[id]">): Promise<Metadata> {
  const { id } = await params;
  const q = await getQuestion(Number(id));
  if (!q) return { title: "Question not found" };
  const description = `A ${q.level.toLowerCase()} ${q.topic} interview question, explained step by step.`;
  return {
    title: q.title,
    description,
    alternates: { canonical: `/q/${q.id}` },
    openGraph: { title: q.title, description, type: "article", url: `/q/${q.id}` },
  };
}

export async function generateStaticParams() {
  return (await getAllIds()).map((id) => ({ id: String(id) }));
}

export default function QuestionPage({ params }: PageProps<"/q/[id]">) {
  return (
    <>
      <Suspense fallback={null}>
        <SolvedBadge params={params} />
      </Suspense>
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
  const jsonLd = q && {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: q.title,
    learningResourceType: "Interview question",
    educationalLevel: q.level,
    about: q.topic,
    url: `${process.env.SITE_URL ?? "http://localhost:3000"}/q/${q.id}`,
  };
  return (
    <>
      {jsonLd && (
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      )}
      <QuestionDetail id={Number(id)} />
      <Suspense fallback={<div className="card skel">Loading your attempts and the discussion…</div>}>
        <QuestionExtras id={Number(id)} topic={q?.topic ?? ""} />
      </Suspense>
    </>
  );
}

// per-user, so it streams in: the rest of the page doesn't wait for it
async function SolvedBadge({ params }: { params: PageProps<"/q/[id]">["params"] }) {
  const { id } = await params;
  const session = await getSession();
  const attempts = await getAttempts(session.user, Number(id));
  return attempts.some((a) => a.result === "solved") ? <p className="streak">✓ You solved this one</p> : null;
}
