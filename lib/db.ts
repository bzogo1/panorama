import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;

// neon() throws without a connection string and CI builds have no env vars,
// so fall back to a stub that resolves empty. Callers guard with hasDb.
const stub = (() => Promise.resolve([])) as unknown as ReturnType<typeof neon>;
export const sql = url ? neon(url) : stub;
export const hasDb = !!url;
