import { Suspense } from "react";
import { LoginForm } from "@/components/login-form";

export default function Login({ searchParams }: PageProps<"/login">) {
  return (
    <>
      <h1>Sign in</h1>
      <Suspense fallback={null}>
        <Form searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Form({ searchParams }: { searchParams: PageProps<"/login">["searchParams"] }) {
  const next = (await searchParams).next;
  return <LoginForm next={typeof next === "string" ? next : "/"} />;
}
