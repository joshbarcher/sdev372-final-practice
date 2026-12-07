# Parcel Lockers

The starter for the SDEV 372 final practice exercise: two small Node apps, each with its
Dockerfile.

| Folder | What it is | Listens on |
|---|---|---|
| `api/` | the parcels API: `GET /api/parcels`, `GET /api/health` | port 4317 |
| `web/` | the web page; it reads the parcels from the API at the address in `API_URL` | port 5180 |

You do not need to change either app.
