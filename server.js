// Requirement Intake — static web server for Render (Web Service)
// Serves the single-page app in ./public and binds to Render's assigned PORT.
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;          // Render injects PORT
const PUBLIC = path.join(__dirname, "public");

// Health check — referenced by render.yaml (healthCheckPath: /healthz)
app.get("/healthz", (_req, res) => res.type("text/plain").send("ok"));

// Serve static assets (index.html, and anything else you drop in /public)
app.use(express.static(PUBLIC, { extensions: ["html"] }));

// --- Optional future extension -------------------------------------------
// The app can POST a generated requirement record here. Render's filesystem
// is ephemeral, so wire this to a database or object store before relying on
// persistence. Left unmounted by default.
//
// app.use(express.json({ limit: "256kb" }));
// app.post("/api/requirements", (req, res) => {
//   console.log("received requirement:", req.body && req.body.id);
//   res.status(201).json({ ok: true });
// });
// -------------------------------------------------------------------------

// Fallback: any unmatched path returns the app (works on Express 4 and 5).
app.use((_req, res) => res.sendFile(path.join(PUBLIC, "index.html")));

app.listen(PORT, "0.0.0.0", () =>
  console.log(`Requirement Intake listening on http://0.0.0.0:${PORT}`)
);
