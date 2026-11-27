"use client";

// Shows when the question was added
export function AskedOn({ iso }: { iso: string }) {
  return <p className="muted">Added on {new Date(iso).toLocaleDateString()}</p>;
}
