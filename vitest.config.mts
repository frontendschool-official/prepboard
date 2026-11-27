import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },  // Vite now reads "@/..." from tsconfig itself
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.{ts,tsx}"],
    env: { PAYMENT_WEBHOOK_SECRET: "test-secret" },
  },
});
