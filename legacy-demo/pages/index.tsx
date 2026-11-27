import Link from "next/link";
import type { GetStaticProps } from "next";
import { QUESTIONS, type Question } from "@/lib/questions";

export const getStaticProps: GetStaticProps<{ questions: Question[] }> = async () => {
  return { props: { questions: QUESTIONS }, revalidate: 60 };
};

export default function Home({ questions }: { questions: Question[] }) {
  return (
    <ul>{questions.map((q) => <li key={q.id}><Link href={`/q/${q.id}`}>{q.title}</Link></li>)}</ul>
  );
}
