import { it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";

vi.mock("@/lib/db", () => ({ getSession: async () => ({ name: "Ananya" }) }));
import { Greeting } from "@/components/greeting";

// An async Server Component is an async function that returns JSX
it("greets the signed-in user", async () => {
  render(await Greeting());
  expect(screen.getByText("Signed in as Ananya")).toBeTruthy();
});
