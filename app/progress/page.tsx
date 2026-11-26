import { Suspense } from "react";
import { Stats, Activity, Recommendations, Skeleton } from "@/components/progress-widgets";
import WidgetError from "@/components/widget-error";

export default function Progress() {
  return (
    <>
      <h1>Your progress</h1>
      <Suspense fallback={<Skeleton label="Loading stats…" />}>
        <Stats />
      </Suspense>
      <Suspense fallback={<Skeleton label="Loading activity…" h={130} />}>
        <Activity />
      </Suspense>
      <WidgetError title="Recommendations">
        <Suspense fallback={<Skeleton label="Finding what to practise next…" h={130} />}>
          <Recommendations />
        </Suspense>
      </WidgetError>
    </>
  );
}
