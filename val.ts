// Paste this into val.town as an HTTP val
// It stores a global jump counter using Val.town's built-in blob storage
// GET = read count, POST = increment count

import { blob } from "https://esm.town/v/std/blob";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json",
};

export default async function(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: CORS });
  }

  const key = "little-bloke-jumps";
  let count: number = (await blob.getJSON(key)) ?? 0;

  if (req.method === "POST") {
    count++;
    await blob.setJSON(key, count);
  }

  return Response.json({ count }, { headers: CORS });
}
