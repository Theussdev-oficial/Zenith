import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { ENV } from "./env";
import { setDatabase } from "../db";

let db: any = null;

export async function initializeDatabase() {
  if (db) {
    return db;
  }

  try {
    if (!ENV.databaseUrl) {
      console.warn("[db] DATABASE_URL not configured. Database features will be unavailable.");
      return null;
    }

    console.log("[db] Initializing PostgreSQL database connection...");

    // Create postgres client with SSL
    const client = postgres(ENV.databaseUrl, {
      prepare: false,
      ssl: "require",
      idle_timeout: 30,
      max_lifetime: 60 * 30,
    });

    // Create drizzle instance
    db = drizzle(client);

    // Test connection (non-blocking)
    try {
      await client`SELECT 1`;
      console.log("[db] Database connection established successfully");
    } catch (testError) {
      console.warn("[db] Could not test connection, but proceeding:", testError);
    }

    // Set the database instance in the db module
    setDatabase(db);

    // Store client for cleanup
    (db as any).__client = client;

    return db;
  } catch (error) {
    console.error("[db] Failed to initialize database:", error);
    // Don't throw - allow app to start without database
    return null;
  }
}

export function getDatabase() {
  if (!db) {
    throw new Error("Database not initialized. Call initializeDatabase() first.");
  }
  return db;
}
