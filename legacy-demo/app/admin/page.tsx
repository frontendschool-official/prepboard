import { cookies } from "next/headers";

export default async function Admin() {
  const role = (await cookies()).get("role")?.value ?? "user";
  return <h1>Admin ({role})</h1>;
}
