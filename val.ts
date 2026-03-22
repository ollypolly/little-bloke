// Paste this into val.town as an HTTP val
// Atomic jump counter using Val.town's built-in SQLite

import { sqlite } from "https://esm.town/v/std/sqlite";

await sqlite.execute(`CREATE TABLE IF NOT EXISTS counter (id TEXT PRIMARY KEY, count INTEGER DEFAULT 0)`);
await sqlite.execute(`INSERT OR IGNORE INTO counter VALUES ('jumps', 0)`);

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json",
};

export default async function(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: CORS });
  }

  if (req.method === "POST") {
    await sqlite.execute(`UPDATE counter SET count = count + 1 WHERE id = 'jumps'`);
  }

  const rows = await sqlite.execute(`SELECT count FROM counter WHERE id = 'jumps'`);
  return Response.json({ count: rows.rows[0][0] }, { headers: CORS });
}
