import { Suspense } from "react";
import { getAllIds, getQuestion } from "@/lib/questions";
import { EditForm } from "@/components/edit-form";

// Prerender the editor for known ids, so the form is in the HTML (works without JavaScript)
export async function generateStaticParams() {
  return (await getAllIds()).map((id) => ({ id: String(id) }));
}

export default function EditQuestion({ params }: PageProps<"/admin/q/[id]">) {
  return (
    <Suspense fallback={<p className="muted">Loading editor…</p>}>
      <Editor params={params} />
    </Suspense>
  );
}

async function Editor({ params }: { params: PageProps<"/admin/q/[id]">["params"] }) {
  const { id } = await params;
  const q = await getQuestion(Number(id));
  if (!q) return <p>Not found</p>;
  return (
    <>
      <h1>Edit question {q.id}</h1>
      <p className="crumb">Current title: <b id="current">{q.title}</b></p>
      <EditForm id={q.id} title={q.title} />
    </>
  );
}
