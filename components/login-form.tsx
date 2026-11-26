"use client";

import { useActionState } from "react";
import { login } from "@/app/login/actions";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="card">
      <input type="hidden" name="next" value={next} />
      <label className="search"><span>Username</span><input name="user" autoComplete="username" defaultValue={state.user} /></label>
      <label className="search"><span>Password</span><input name="password" type="password" autoComplete="current-password" /></label>
      <button className="bm" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
      {state.error && <p className="error" role="alert">{state.error}</p>}
    </form>
  );
}
