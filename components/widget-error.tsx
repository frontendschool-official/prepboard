"use client";

import { catchError, type ErrorInfo } from "next/error";

// An error boundary for one widget, so one failure doesn't take down the page
function WidgetFallback(props: { title: string }, { error, retry }: ErrorInfo) {
  return (
    <div className="card err" role="alert">
      <h2>{props.title} is unavailable right now</h2>
      {/* In production the server's message is hidden on purpose. Show something human. */}
      <p>We'll show your next questions as soon as it's back.</p>
      <button className="bm" onClick={() => retry()}>Try again</button>
    </div>
  );
}

export default catchError(WidgetFallback);
