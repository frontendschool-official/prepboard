import { it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Collapsible } from "@/components/collapsible";

it("shows the answer only after a click", async () => {
  render(<Collapsible label="answer"><p>Use a cleanup function.</p></Collapsible>);
  expect(screen.queryByText("Use a cleanup function.")).toBeNull();

  await userEvent.click(screen.getByRole("button", { name: "Show answer" }));

  expect(screen.getByText("Use a cleanup function.")).toBeTruthy();
  expect(screen.getByRole("button").getAttribute("aria-expanded")).toBe("true");
});
