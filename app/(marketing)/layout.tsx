import { UserBadge } from "@/components/user-badge";

// Marketing pages must stay fully static: fail the build if anything makes them dynamic
export const ensureStatic = "navigation";

// Only pages inside (marketing) get this banner. The folder name is not in the URL.
export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className="banner">New: daily question streaks are live 🔥 <UserBadge /></div>
      {children}
    </>
  );
}
