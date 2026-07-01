# Requirement Intake — Decentralized AI Governance

A single-page web app for collecting one atomic AI-governance requirement and generating
its machine-readable record plus ODRL / Rego skeletons and a conformance test. This repo
wraps the app in a tiny Node server so it runs as a **Render Web Service**.

```
.
├── public/
│   └── index.html      # the app (self-contained: HTML + CSS + JS, no build step)
├── server.js           # Express static server; binds 0.0.0.0:$PORT, /healthz check
├── package.json        # start script + Express dependency
├── render.yaml         # Render Blueprint (one-click deploy)
├── .gitignore
└── README.md
```

---

## Deploy to Render

### Option A — Blueprint (recommended, one click)

1. Push this folder to a GitHub/GitLab repo.
2. In Render: **New +** → **Blueprint** → connect the repo.
3. Render reads `render.yaml`, provisions the web service, runs `npm install`, then
   `npm start`. When the health check at `/healthz` passes, your URL goes live at
   `https://<name>.onrender.com`.

### Option B — Manual Web Service

1. Push the repo. In Render: **New +** → **Web Service** → connect the repo.
2. Settings:
   - **Runtime:** Node
   - **Build command:** `npm install`
   - **Start command:** `npm start`
   - **Health check path:** `/healthz`
   - **Instance type:** Free (or any paid tier)
3. Create the service and wait for the first deploy.

### Option C — Static Site (cheapest, no server)

Because the app is fully client-side, you can skip the server entirely:

- **New +** → **Static Site** → connect the repo
- **Build command:** *(leave empty)*
- **Publish directory:** `public`

Static sites are free, always-on (no cold starts), and served from a CDN. Choose this
unless you plan to add server-side endpoints (see *Extending* below).

---

## Notes on the free tier

Free **web services** spin down after ~15 minutes of inactivity and cold-start on the next
request (roughly 30–60 s). Free **static sites** do not spin down. For an always-on server,
use a paid instance type. The `NODE_VERSION` in `render.yaml` pins the runtime; adjust as needed.

---

## Run locally

```bash
npm install
npm start
# open http://localhost:3000
```

Set a custom port with `PORT=8080 npm start`.

---

## Extending (optional)

`server.js` contains a commented stub for `POST /api/requirements`, so the app could submit
a generated requirement record back to the server instead of only downloading it. Render's
filesystem is **ephemeral** — anything written to disk is lost on redeploy/restart — so wire
that endpoint to a managed database (e.g. Render Postgres) or object store before relying on
persistence. A natural next step is to append submissions to the coverage-matrix requirement
log.
