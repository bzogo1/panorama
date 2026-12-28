import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;

// Lazily-typed proxy: neon() throws without a connection string, and CI builds
// have no env vars. Callers must handle a missing database gracefully.
export const sql = url ? neon(url) : (null as unknown as ReturnType<typeof neon>);
export const hasDb = !!url;
