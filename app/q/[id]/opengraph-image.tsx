import { ImageResponse } from "next/og";
import { getQuestion, getAllIds } from "@/lib/questions";

export const alt = "PrepBoard interview question";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getAllIds()).map((id) => ({ id: String(id) }));
}

// One share image per question, generated from the data
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const q = await getQuestion(Number((await params).id));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
                    padding: 72, background: "#fafaf9", borderLeft: "24px solid #1d4ed8", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 34, color: "#1d4ed8", fontWeight: 800 }}>PrepBoard</div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 800, color: "#1c1917", lineHeight: 1.15 }}>{q?.title ?? "Interview question"}</div>
        <div style={{ display: "flex", fontSize: 30, color: "#57534e" }}>{`${q?.topic ?? ""} · ${q?.level ?? ""} · frontend interview prep`}</div>
      </div>
    ),
    size,
  );
}
