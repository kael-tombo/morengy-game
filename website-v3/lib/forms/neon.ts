import { neon } from "@neondatabase/serverless";
import type { Store, Submission } from "./store";

/** The only statement the site ever sends. Its database role may insert and nothing else. */
export const insert =
  "insert into submissions (id, kind, received_at, data) values ($1, $2, $3, $4::jsonb) on conflict do nothing";
export const values = ({ id, kind, receivedAt, data }: Submission) => [id, kind, receivedAt, JSON.stringify(data)];

export function neonStore(url: string): Store {
  return {
    async save(submission) {
      // Resolves after the database has committed the row.
      await neon(url).query(insert, values(submission), { fetchOptions: { signal: AbortSignal.timeout(8000) } });
    },
  };
}
