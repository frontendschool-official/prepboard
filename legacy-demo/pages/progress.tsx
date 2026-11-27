import type { GetServerSideProps } from "next";

export const getServerSideProps: GetServerSideProps<{ user: string; streak: number }> = async ({ req }) => {
  const user = req.cookies.user ?? "guest";
  return { props: { user, streak: Number(req.cookies.streak ?? 0) } };
};

export default function Progress({ user, streak }: { user: string; streak: number }) {
  return <><h1>Your progress</h1><p>{user}: 🔥 {streak}-day streak</p></>;
}
