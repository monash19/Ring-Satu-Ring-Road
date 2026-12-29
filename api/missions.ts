import type { VercelRequest, VercelResponse } from "@vercel/node";

const missions = [
  {
    id: "CH-001",
    title: "Penjemputan Kediaman Dinas",
    role: "chauffeur",
    origin: "Kediaman Dinas",
    destination: "Kompleks Pemerintahan",
    duration: "8–12 menit",
    description: "Jalankan pemeriksaan kendaraan, jemput pejabat fiktif, lalu antar dengan aman."
  },
  {
    id: "CH-002",
    title: "Agenda Gedung Konferensi",
    role: "chauffeur",
    origin: "Kompleks Pemerintahan",
    destination: "Gedung Konferensi",
    duration: "10–15 menit",
    description: "Antarkan kendaraan utama menuju lokasi agenda dan parkir di area yang tersedia."
  },
  {
    id: "MC-001",
    title: "Perjalanan Rombongan",
    role: "escort",
    origin: "Garasi Resmi",
    destination: "Kompleks Pemerintahan",
    duration: "10–15 menit",
    description: "Ikuti kendaraan utama dengan jarak aman dan patuhi kondisi lalu lintas."
  }
];

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  return res.status(200).json({ missions });
}