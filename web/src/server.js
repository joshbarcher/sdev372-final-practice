import express from "express";

const port = Number(process.env.PORT) || 5180;
const apiUrl = process.env.API_URL || "http://localhost:4317";

const app = express();

function page(body) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Parcel Lockers</title>
<style>
  body { margin: 0; background: #16191d; color: #e9edf0; font-family: "Segoe UI", system-ui, sans-serif; }
  main { max-width: 760px; margin: 0 auto; padding: 32px 24px; }
  h1 { margin: 0 0 4px; font-size: 30px; }
  .sub { margin: 0 0 22px; color: #95a1ab; }
  table { width: 100%; border-collapse: collapse; background: #1f2429; border-radius: 10px; overflow: hidden; }
  th, td { text-align: left; padding: 10px 14px; border-bottom: 1px solid #2f363d; }
  th { color: #f0b54a; font-weight: 600; }
  .error { padding: 16px; border-radius: 10px; background: #3a1f22; color: #ff8a80; }
  footer { margin-top: 18px; color: #95a1ab; font-size: 14px; }
</style>
</head>
<body><main>
<h1>Parcel Lockers</h1>
<p class="sub">Parcels waiting for pickup</p>
${body}
</main></body>
</html>`;
}

app.get("/", async (req, res) => {
  try {
    const answer = await fetch(`${apiUrl}/api/parcels`);
    const parcels = await answer.json();
    const rows = parcels
      .map((p) => `<tr><td>${p.id}</td><td>${p.locker}</td><td>${p.recipient}</td><td>${p.arrived}</td></tr>`)
      .join("");
    res.send(page(`<table><tr><th>Parcel</th><th>Locker</th><th>Recipient</th><th>Arrived</th></tr>${rows}</table>
<footer>Parcels from ${apiUrl}</footer>`));
  } catch {
    res.status(502).send(page(`<p class="error">Could not reach the parcels API at ${apiUrl}</p>`));
  }
});

app.listen(port, () => {
  console.log(`parcels-web listening on port ${port}, reading parcels from ${apiUrl}`);
});
