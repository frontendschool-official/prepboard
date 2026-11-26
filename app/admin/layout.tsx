// No auth check here: layouts don't re-run on every navigation, and hiding
// {children} doesn't stop them rendering. Checks live in the DAL instead.
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <>{children}</>;
}
