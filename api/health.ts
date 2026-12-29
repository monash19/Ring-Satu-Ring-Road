import type { VercelRequest, VercelResponse } from "@vercel/node";

export default function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    ok: true,
    name: "RING SATU",
    version: "0.1.0",
    message: "RING SATU API is online",
    timestamp: new Date().toISOString()
  });
}