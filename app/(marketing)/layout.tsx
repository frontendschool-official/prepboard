// Only pages inside (marketing) get this banner. The folder name is not in the URL.
export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className="banner">New: daily question streaks are live 🔥</div>
      {children}
    </>
  );
}
