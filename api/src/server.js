import express from "express";

const port = Number(process.env.PORT) || 4317;

const parcels = [
  { id: "P-1042", locker: "A3", recipient: "M. Okafor", arrived: "2026-12-04" },
  { id: "P-1043", locker: "A7", recipient: "J. Tran", arrived: "2026-12-04" },
  { id: "P-1047", locker: "B1", recipient: "S. Lindqvist", arrived: "2026-12-05" },
  { id: "P-1051", locker: "B4", recipient: "R. Alvarez", arrived: "2026-12-05" },
  { id: "P-1055", locker: "C2", recipient: "D. Haddad", arrived: "2026-12-06" },
  { id: "P-1058", locker: "C6", recipient: "K. Nakamura", arrived: "2026-12-06" },
];

const app = express();

app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.get("/api/parcels", (req, res) => res.json(parcels));

app.listen(port, () => {
  console.log(`parcels-api listening on port ${port}`);
});
