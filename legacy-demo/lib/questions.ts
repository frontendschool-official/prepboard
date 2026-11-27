export type Question = { id: number; title: string; topic: string; level: string; answer: string };
export const QUESTIONS: Question[] = [
  { id: 1, title: "Why does useEffect run twice in dev?", topic: "react", level: "Easy", answer: "Strict Mode mounts, unmounts and mounts again to surface missing cleanups." },
  { id: 2, title: "What is a closure?", topic: "javascript", level: "Easy", answer: "A function together with the variables it captured from where it was created." },
  { id: 3, title: "What does key do in a list?", topic: "react", level: "Medium", answer: "It tells React which item is which between renders." },
];
export async function getQuestion(id: number) {
  await new Promise((r) => setTimeout(r, 100)); // pretend: a database
  return QUESTIONS.find((q) => q.id === id) ?? null;
}
