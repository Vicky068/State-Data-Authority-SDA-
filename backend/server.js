const cors = require("cors");
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 8000;
const DATA_PATH = path.join(__dirname, "..", "data", "seed_datasets.json");

let datasets = [];

function loadDatasets() {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  datasets = JSON.parse(raw);
}

function nextId() {
  const numbers = datasets
    .map((d) => {
      const match = String(d.id || "").match(/(\d+)$/);
      return match ? parseInt(match[1], 10) : 0;
    })
    .filter((n) => !Number.isNaN(n));
  const n = numbers.length ? Math.max(...numbers) + 1 : 1;
  return `UP-NEW-${String(n).padStart(3, "0")}`;
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function validateDataset(body) {
  const errors = [];
  const required = [
    "title",
    "department",
    "sector",
    "formats",
    "update_frequency",
    "description",
    "classification",
  ];

  for (const field of required) {
    if (field === "formats") {
      if (!Array.isArray(body.formats) || body.formats.length === 0) {
        errors.push("At least one data format is required.");
      } else if (!body.formats.some((f) => String(f).trim())) {
        errors.push("At least one data format is required.");
      }
    } else if (!isNonEmptyString(body[field])) {
      const label = field.replace(/_/g, " ");
      errors.push(`${label.charAt(0).toUpperCase() + label.slice(1)} is required.`);
    }
  }

  return errors;
}

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ],
    credentials: true,
  })
);
app.use(express.json());

loadDatasets();

app.get("/api/datasets", (req, res) => {
  const { sector, classification, status, search } = req.query;
  let result = [...datasets];

  if (sector) {
    const s = sector.toLowerCase();
    result = result.filter((d) => (d.sector || "").toLowerCase() === s);
  }
  if (classification) {
    const c = classification.toLowerCase();
    result = result.filter(
      (d) => (d.classification || "").toLowerCase() === c
    );
  }
  if (status) {
    const st = status.toLowerCase();
    result = result.filter((d) => (d.status || "").toLowerCase() === st);
  }
  if (search) {
    const q = search.toLowerCase().trim();
    result = result.filter(
      (d) =>
        (d.title || "").toLowerCase().includes(q) ||
        (d.description || "").toLowerCase().includes(q)
    );
  }

  res.json({ count: result.length, datasets: result });
});

app.get("/api/datasets/:id", (req, res) => {
  const dataset = datasets.find((d) => d.id === req.params.id);
  if (!dataset) {
    return res.status(404).json({ detail: `Dataset '${req.params.id}' not found.` });
  }
  res.json(dataset);
});

app.post("/api/datasets", (req, res) => {
  const errors = validateDataset(req.body);
  if (errors.length) {
    return res.status(422).json({
      detail: errors.join(" "),
      errors,
    });
  }

  const body = req.body;
  const formats = body.formats.map((f) => String(f).trim()).filter(Boolean);
  const tags = Array.isArray(body.tags)
    ? body.tags
    : typeof body.tags === "string"
      ? body.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

  const entry = {
    id: nextId(),
    title: body.title.trim(),
    department: body.department.trim(),
    sector: body.sector.trim(),
    formats,
    update_frequency: body.update_frequency.trim(),
    last_updated: new Date().toISOString().slice(0, 10),
    record_count: 0,
    coverage: body.coverage?.trim() || "District",
    description: body.description.trim(),
    tags,
    classification: body.classification.trim(),
    status: "Pending Review",
  };

  datasets.push(entry);
  res.status(201).json(entry);
});

app.get("/api/sectors", (_req, res) => {
  const sectors = [...new Set(datasets.map((d) => d.sector).filter(Boolean))].sort();
  res.json({ sectors });
});

app.get("/api/departments", (_req, res) => {
  const departments = [
    ...new Set(datasets.map((d) => d.department).filter(Boolean)),
  ].sort();
  res.json({ departments });
});

app.listen(PORT, () => {
  console.log(`SDA API running at http://localhost:${PORT}`);
});
