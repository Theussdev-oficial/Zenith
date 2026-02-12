import { defineConfig } from "drizzle-kit";

// DATABASE_URL will be provided by environment
const connectionString = process.env.DATABASE_URL || "";

export default defineConfig({
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: connectionString,
  },
  casing: "snake_case",
});

// Note: Using postgres-js driver for better SSL support with Supabase
