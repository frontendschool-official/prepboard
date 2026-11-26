"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { saveTitle, type SaveState } from "@/app/admin/actions";

function SubmitButton() {
  const { pending } = useFormStatus(); // reads the status of the parent <form>
  return <button className="bm" type="submit" disabled={pending}>{pending ? "Saving…" : "Save"}</button>;
}

export function EditForm({ id, title }: { id: number; title: string }) {
  const [state, formAction] = useActionState<SaveState, FormData>(saveTitle, { ok: false });
  return (
    <form action={formAction} className="card">
      <input type="hidden" name="id" value={id} />
      <label className="search">
        <span>Title</span>
        <input name="title" defaultValue={state.values?.title ?? title} aria-invalid={!!state.errors?.title} />
        {state.errors?.title && <small className="error">{state.errors.title[0]}</small>}
      </label>
      <SubmitButton />
      {state.message && <p className={state.ok ? "okmsg" : "error"} role="status">{state.message}</p>}
    </form>
  );
}
