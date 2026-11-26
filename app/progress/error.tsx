"use client";

// Route-level boundary: catches anything on /progress that a widget boundary didn't
export default function ProgressError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="card err" role="alert">
      <h2>Your progress couldn't load</h2>
      <p>Error id: {error.digest}</p>
      <button className="bm" onClick={() => retry()}>Try again</button>
    </div>
  );
}
