### *Note on Use of AI Tools*

_**Please do not use AI tools to write code for this assignment.**_ _This task is designed to evaluate your own ability to think through a problem, architect a solution, and write clean, functional code across the stack. We are not expecting perfection - an incomplete but thoughtful submission tells us far more than a polished AI-generated one._

_If you get stuck, don't worry - just submit what you have managed to do, and use comments or your README to explain:_

- _What you were trying to do_
- _How you approached the problem_
- _Where and why you ran into trouble_

---

## Background

The **State Data Authority (SDA) of Uttar Pradesh** is building a **Metadata Registry Platform** - a central catalogue that enables all UP government departments to register, discover, and govern their data assets in line with the state's Vision 2030 and the DPDP Act.

You are tasked with building a **prototype of two core interfaces** of this platform:

1. A **public dataset discovery portal** - where users can search and explore datasets registered by UP departments.
2. A **department metadata registration form** - where government staff can submit new dataset entries for review.

---

## Assignment Overview

Build a minimal but functional **full-stack web application** using:

- **Frontend:** React (any component library of your choice - MUI, Ant Design, Tailwind, etc.)
- **Backend:** FastAPI (Python) **or** Express (Node.js) - your choice

A seed dataset is provided below so you do not need to collect or scrape data. Focus your time on building the application.

**Expected time:** 3–4 hours

---

## Seed Dataset

Save the following as `data/seed_datasets.json` and use it as your backend's data store (no database setup required).

```json
[
  {
    "id": "UP-REV-001",
    "title": "Land Records – Bhulekh UP",
    "department": "Revenue Department",
    "sector": "Land & Revenue",
    "formats": ["CSV", "JSON"],
    "update_frequency": "Monthly",
    "last_updated": "2024-11-01",
    "record_count": 158000000,
    "coverage": "State",
    "description": "District-wise land ownership and mutation records for all 75 districts of Uttar Pradesh.",
    "tags": ["land", "revenue", "bhulekh", "mutation"],
    "classification": "Public",
    "status": "Registered"
  },
  {
    "id": "UP-EDU-002",
    "title": "School Enrollment and Attendance – DISE UP",
    "department": "Basic Education Department",
    "sector": "Education",
    "formats": ["CSV", "XLSX"],
    "update_frequency": "Annual",
    "last_updated": "2024-06-15",
    "record_count": 2800000,
    "coverage": "District",
    "description": "School-wise and district-wise enrollment, attendance, dropout rates, and infrastructure data for government schools.",
    "tags": ["education", "schools", "enrollment", "DISE"],
    "classification": "Public",
    "status": "Registered"
  },
  {
    "id": "UP-HEA-003",
    "title": "Health Facility Registry – HMIS UP",
    "department": "Health Department",
    "sector": "Health",
    "formats": ["CSV", "API"],
    "update_frequency": "Quarterly",
    "last_updated": "2024-09-30",
    "record_count": 45000,
    "coverage": "Block",
    "description": "Registry of all public health facilities in UP including PHCs, CHCs, and district hospitals with services and staffing data.",
    "tags": ["health", "hospitals", "HMIS", "primary care"],
    "classification": "Public",
    "status": "Registered"
  },
  {
    "id": "UP-AGR-004",
    "title": "Crop Sowing and Yield Estimates",
    "department": "Agriculture Department",
    "sector": "Agriculture",
    "formats": ["XLSX", "PDF"],
    "update_frequency": "Seasonal",
    "last_updated": "2024-04-01",
    "record_count": 950000,
    "coverage": "District",
    "description": "Season-wise district-level crop area, production, and yield estimates for Kharif and Rabi seasons.",
    "tags": ["agriculture", "crop", "yield", "kharif", "rabi"],
    "classification": "Public",
    "status": "Registered"
  },
  {
    "id": "UP-PWD-005",
    "title": "Road Network and Condition Survey",
    "department": "Public Works Department",
    "sector": "Infrastructure",
    "formats": ["GeoJSON", "CSV"],
    "update_frequency": "Bi-annual",
    "last_updated": "2023-12-01",
    "record_count": 320000,
    "coverage": "District",
    "description": "District-wise road network data including road length, surface type, condition rating, and maintenance status.",
    "tags": ["roads", "infrastructure", "PWD", "connectivity"],
    "classification": "Public",
    "status": "Registered"
  },
  {
    "id": "UP-URB-006",
    "title": "Urban Local Body Property Tax Records",
    "department": "Urban Development Department",
    "sector": "Urban Development",
    "formats": ["CSV"],
    "update_frequency": "Annual",
    "last_updated": "2024-03-31",
    "record_count": 6200000,
    "coverage": "City",
    "description": "Property-level tax assessment and payment records for urban local bodies across UP municipalities.",
    "tags": ["property tax", "ULB", "municipalities", "urban"],
    "classification": "Restricted",
    "status": "Registered"
  },
  {
    "id": "UP-LAB-007",
    "title": "MNREGS Employment and Payments",
    "department": "Rural Development Department",
    "sector": "Rural Development",
    "formats": ["CSV", "JSON"],
    "update_frequency": "Monthly",
    "last_updated": "2024-10-15",
    "record_count": 42000000,
    "coverage": "Block",
    "description": "Worker-level MNREGS job card, work demand, attendance, and payment data at block and gram panchayat level.",
    "tags": ["MNREGS", "rural", "employment", "wages"],
    "classification": "Public",
    "status": "Registered"
  },
  {
    "id": "UP-POW-008",
    "title": "Electricity Consumer and Billing Data – UPPCL",
    "department": "Energy Department",
    "sector": "Energy",
    "formats": ["CSV"],
    "update_frequency": "Monthly",
    "last_updated": "2024-11-30",
    "record_count": 28000000,
    "coverage": "District",
    "description": "Consumer-category wise electricity connections, consumption, billing, and collection data across UPPCL distribution zones.",
    "tags": ["electricity", "UPPCL", "energy", "billing"],
    "classification": "Restricted",
    "status": "Registered"
  },
  {
    "id": "UP-WOM-009",
    "title": "Anganwadi Beneficiary and Nutrition Data – ICDS",
    "department": "Women and Child Development",
    "sector": "Social Welfare",
    "formats": ["CSV", "XLSX"],
    "update_frequency": "Monthly",
    "last_updated": "2024-10-01",
    "record_count": 18500000,
    "coverage": "Block",
    "description": "Anganwadi centre-wise data on beneficiary registration, supplementary nutrition, immunisation, and growth monitoring.",
    "tags": ["ICDS", "nutrition", "anganwadi", "women", "children"],
    "classification": "Public",
    "status": "Registered"
  },
  {
    "id": "UP-FIN-010",
    "title": "State Budget Expenditure – IFMS UP",
    "department": "Finance Department",
    "sector": "Finance & Governance",
    "formats": ["XLSX", "PDF"],
    "update_frequency": "Annual",
    "last_updated": "2024-07-01",
    "record_count": 12000,
    "coverage": "State",
    "description": "Head-of-account wise budget allocation and actual expenditure for all UP government departments.",
    "tags": ["budget", "expenditure", "IFMS", "finance"],
    "classification": "Public",
    "status": "Registered"
  },
  {
    "id": "UP-POL-011",
    "title": "FIR and Crime Statistics – UP Police",
    "department": "Home Department",
    "sector": "Law & Order",
    "formats": ["CSV"],
    "update_frequency": "Monthly",
    "last_updated": "2024-11-01",
    "record_count": 4500000,
    "coverage": "District",
    "description": "District and police station wise FIR counts, crime categories, and case disposal statistics.",
    "tags": ["crime", "FIR", "police", "law and order"],
    "classification": "Restricted",
    "status": "Pending Review"
  },
  {
    "id": "UP-WAT-012",
    "title": "Jal Jeevan Mission – Household Tap Connection Status",
    "department": "Jal Shakti Department",
    "sector": "Water & Sanitation",
    "formats": ["CSV", "JSON"],
    "update_frequency": "Monthly",
    "last_updated": "2024-11-15",
    "record_count": 34000000,
    "coverage": "Village",
    "description": "Village-level data on household functional tap connections under Jal Jeevan Mission across all 75 districts.",
    "tags": ["water", "JJM", "tap connection", "rural"],
    "classification": "Public",
    "status": "Registered"
  },
  {
    "id": "UP-SOC-013",
    "title": "Pension Scheme Beneficiaries – Social Welfare",
    "department": "Social Welfare Department",
    "sector": "Social Welfare",
    "formats": ["CSV"],
    "update_frequency": "Quarterly",
    "last_updated": "2024-09-01",
    "record_count": 9800000,
    "coverage": "District",
    "description": "Beneficiary-wise data for old age, widow, and disability pension schemes with payment and verification status.",
    "tags": ["pension", "social welfare", "elderly", "disability"],
    "classification": "Restricted",
    "status": "Registered"
  },
  {
    "id": "UP-ENV-014",
    "title": "Air Quality Monitoring – UPPCB",
    "department": "Environment Department",
    "sector": "Environment",
    "formats": ["CSV", "JSON", "API"],
    "update_frequency": "Daily",
    "last_updated": "2024-11-30",
    "record_count": 870000,
    "coverage": "City",
    "description": "Hourly and daily AQI readings from UPPCB monitoring stations across major cities in Uttar Pradesh.",
    "tags": ["air quality", "AQI", "pollution", "UPPCB"],
    "classification": "Public",
    "status": "Registered"
  },
  {
    "id": "UP-IRR-015",
    "title": "Canal Irrigation Network and Water Release Data",
    "department": "Irrigation Department",
    "sector": "Agriculture",
    "formats": ["CSV", "XLSX"],
    "update_frequency": "Seasonal",
    "last_updated": "2024-05-01",
    "record_count": 280000,
    "coverage": "District",
    "description": "Canal network inventory, command area, and seasonal water release data for all major and medium irrigation projects in UP.",
    "tags": ["irrigation", "canal", "water", "agriculture"],
    "classification": "Public",
    "status": "Pending Review"
  }
]
```

---

## Section 1: Backend API

**File:** `backend/main.py` (FastAPI) or `backend/server.js` (Express)

Build a REST API that serves the seed data and accepts new registrations.

### Required Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/datasets` | List all datasets. Support query params: `sector`, `classification`, `status`, `search` (text match on title/description) |
| `GET` | `/api/datasets/{id}` | Return a single dataset by ID |
| `POST` | `/api/datasets` | Accept a new dataset registration entry |
| `GET` | `/api/sectors` | Return list of distinct sectors |
| `GET` | `/api/departments` | Return list of distinct departments |

### Requirements

- Use `seed_datasets.json` as the in-memory data store (no database needed)
- `POST /api/datasets` must validate required fields - return a `422` with a meaningful message if validation fails
- Required fields for POST: `title`, `department`, `sector`, `formats`, `update_frequency`, `description`, `classification`
- Enable CORS so the React frontend can call the API on a different port
- New entries submitted via POST should be queryable via GET within the same session

---

## Section 2: React Frontend

Build a single-page React application with **two views**, accessible via client-side routing (React Router or equivalent).

### View 1: Dataset Discovery Portal

- Display a **searchable, filterable grid or list** of all registered datasets
- Filters: **Sector** and **Classification** (Public / Restricted / Confidential) - use dropdowns or a sidebar panel
- Text search across dataset title and description
- Each dataset card should show: Title, Department, Sector, Format badges, Last Updated, Classification badge, Status
- Clicking a dataset should open a **detail view** showing all metadata fields
- Show the total count of datasets matching the current filters

### View 2: Dataset Registration Form

A form for UP government department staff to register a new dataset:

| Field | Type | Required |
|-------|------|----------|
| Title | Text input | Yes |
| Department | Text input | Yes |
| Sector | Dropdown (from `/api/sectors`) | Yes |
| Data Formats | Multi-select (CSV, XLSX, JSON, API, PDF, GeoJSON) | Yes |
| Update Frequency | Dropdown (Daily / Monthly / Quarterly / Annual / Seasonal / One-time) | Yes |
| Coverage Level | Dropdown (Village / Block / District / Division / State) | Yes |
| Description | Textarea | Yes |
| Classification | Dropdown (Public / Restricted / Confidential) | Yes |
| Tags | Text input (comma-separated) | No |

- Validate required fields before allowing submission
- On successful POST, show a confirmation message and offer to reset the form
- On error, show the error message returned by the API

### UX Considerations

The platform will be used by **non-technical government staff** across UP departments. Keep the interface simple and clear:

- Use plain English labels (avoid jargon)
- Empty states should be informative (e.g. "No datasets found for this sector")
- Error messages should be human-readable
- Mobile responsiveness is a bonus, not required

---

## Section 3: Deliverables & Documentation

### Repository Structure

```
sda-metadata-portal/
├── backend/
│   ├── main.py              # or server.js
│   └── requirements.txt     # or package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   └── ...
│   ├── package.json
│   └── ...
├── data/
│   └── seed_datasets.json
└── README.md
```

### README.md Must Include

- How to run the backend and frontend locally (step-by-step, from a fresh clone)
- API endpoint reference (method, path, params, example response)
- Any design decisions or trade-offs you made
- What you would add or improve given more time

---

## Evaluation Criteria (Total: 10 points)

| Component | Points |
|-----------|--------|
| Backend API - correctness, validation, error handling | 3 |
| Frontend - functionality, component structure, usability for non-technical users | 4 |
| Code quality, README clarity, documentation | 3 |

---

## End Goal

By the end of this assessment you should have:

1. A working **REST API** serving the seed dataset and accepting new registrations
2. A **React frontend** with a discovery portal and a registration form
3. A **README** that lets anyone clone and run the project locally in under 5 minutes

Good luck - we look forward to seeing how you think about making government data accessible.
