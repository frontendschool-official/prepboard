import { Suspense } from "react";
import { connection } from "next/server";
import { requireAdmin } from "@/lib/dal";

async function getRevenueReport() {
  await connection(); // per request
  await requireAdmin(); // the check lives WITH the data
  return { month: "November 2026", revenue: "₹4,82,300", topCustomer: "ananya@example.com", churned: 17 };
}

export default function Reports() {
  return (
    <Suspense fallback={<p className="muted">Loading report…</p>}>
      <Report />
    </Suspense>
  );
}

async function Report() {
  const r = await getRevenueReport();
  return (
    <div className="card">
      <h1>Revenue, {r.month}</h1>
      <p>{r.revenue} · top customer {r.topCustomer} · {r.churned} churned</p>
    </div>
  );
}
