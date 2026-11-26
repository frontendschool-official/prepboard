import { Suspense } from "react";
import { getQuestion } from "@/lib/questions";
import { saveTitle } from "../../actions";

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
      <form action={saveTitle} className="card">
        <input type="hidden" name="id" value={q.id} />
        <label className="search"><span>Title</span><input name="title" defaultValue={q.title} /></label>
        <button className="bm" type="submit">Save</button>
      </form>
    </>
  );
}
