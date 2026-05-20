# SDA Metadata Registry Portal

Prototype for the **State Data Authority (SDA) of Uttar Pradesh** — a catalogue to discover government datasets and register new metadata entries.

- **Frontend:** React (Vite) + React Router
- **Backend:** Node.js + Express
- **Data store:** In-memory JSON loaded from `data/seed_datasets.json`

## Project structure

```
sda-metadata-portal/
├── backend/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   └── components/
│   ├── package.json
│   └── vite.config.js
├── data/
│   └── seed_datasets.json
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer (includes `npm`)

## Run locally (from a fresh clone)

### 1. Install and start the backend

```bash
cd backend
npm install
npm start
```

The API listens on **http://localhost:8000**.

### 2. Install and start the frontend (new terminal)

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

The frontend calls `http://localhost:8000` by default. To use another API URL:

```bash
# Windows PowerShell
$env:VITE_API_URL="http://localhost:8000"; npm run dev
```

## Features

### Discovery portal (`/`)

- Search datasets by title or description
- Filter by sector and classification
- Dataset cards with key metadata
- Detail page for a single dataset (`/datasets/:id`)
- Result count for current filters

### Registration form (`/register`)

- Form for department staff to submit new datasets
- Client-side validation on required fields
- Sector dropdown populated from `/api/sectors`
- Success message and option to register another dataset
- API validation errors shown in plain language

## API reference

Base URL: `http://localhost:8000`

### `GET /api/datasets`

List datasets with optional filters.

| Query param       | Description                                      |
|-------------------|--------------------------------------------------|
| `sector`          | Exact sector match (case-insensitive)            |
| `classification`  | `Public`, `Restricted`, or `Confidential`        |
| `status`          | e.g. `Registered`, `Pending Review`              |
| `search`          | Text match in title or description               |

**Example response:**

```json
{
  "count": 15,
  "datasets": [
    {
      "id": "UP-REV-001",
      "title": "Land Records – Bhulekh UP",
      "department": "Revenue Department",
      "sector": "Land & Revenue",
      "formats": ["CSV", "JSON"],
      "classification": "Public",
      "status": "Registered"
    }
  ]
}
```

### `GET /api/datasets/:id`

Returns one dataset or `404` if not found.

### `POST /api/datasets`

Create a new registration (stored in memory for the running server session).

**Required body fields:** `title`, `department`, `sector`, `formats` (array), `update_frequency`, `description`, `classification`

**Optional:** `coverage`, `tags` (array or comma-separated string)

**Example request:**

```json
{
  "title": "Village Health Survey",
  "department": "Health Department",
  "sector": "Health",
  "formats": ["CSV", "JSON"],
  "update_frequency": "Quarterly",
  "coverage": "Village",
  "description": "Block-wise health outreach statistics.",
  "classification": "Public",
  "tags": ["health", "rural"]
}
```

**Success:** `201` with the created dataset (`status`: `Pending Review`)

**Validation failure:** `422` with `{ "detail": "...", "errors": [...] }`

### `GET /api/sectors`

```json
{ "sectors": ["Agriculture", "Education", "Health", "..."] }
```

### `GET /api/departments`

```json
{ "departments": ["Agriculture Department", "..."] }
```

## Design decisions

- **Express + in-memory store** keeps setup minimal (no database) while meeting assignment requirements; data resets when the server restarts except for entries added in the current session.
- **React Router** separates discovery, detail, and registration flows without full page reloads.
- **Plain CSS** avoids extra UI dependencies; labels and empty states are written for non-technical government users.
- **Debounced search** (300ms) reduces API calls while typing in the discovery portal.

## Possible improvements (given more time)

- Persist new registrations to disk or a database
- Server-side pagination for large catalogues
- Authentication for the registration form
- Status filter on the discovery portal
- Allow adding new sectors from the registration form
- Automated API and UI tests
- Hindi language support for field labels
