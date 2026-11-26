import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>We couldn't find that question</h1>
      <p>It may have been removed. <Link href="/">Browse all topics</Link></p>
    </>
  );
}
