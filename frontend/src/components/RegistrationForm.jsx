import { useEffect, useState } from "react";
import { createDataset, fetchSectors } from "../api";

const FORMAT_OPTIONS = ["CSV", "XLSX", "JSON", "API", "PDF", "GeoJSON"];
const FREQUENCIES = [
  "Daily",
  "Monthly",
  "Quarterly",
  "Annual",
  "Seasonal",
  "One-time",
];
const COVERAGE_LEVELS = [
  "Village",
  "Block",
  "District",
  "Division",
  "State",
];
const CLASSIFICATIONS = ["Public", "Restricted", "Confidential"];

const emptyForm = {
  title: "",
  department: "",
  sector: "",
  formats: [],
  update_frequency: "",
  coverage: "",
  description: "",
  classification: "",
  tags: "",
};

export default function RegistrationForm() {
  const [form, setForm] = useState(emptyForm);
  const [sectors, setSectors] = useState([]);
  const [fieldErrors, setFieldErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchSectors()
      .then((data) => setSectors(data.sectors))
      .catch(() => {});
  }, []);

  function setField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: null }));
  }

  function toggleFormat(format) {
    setForm((prev) => {
      const formats = prev.formats.includes(format)
        ? prev.formats.filter((f) => f !== format)
        : [...prev.formats, format];
      return { ...prev, formats };
    });
    setFieldErrors((prev) => ({ ...prev, formats: null }));
  }

  function validate() {
    const errors = {};
    if (!form.title.trim()) errors.title = "Title is required.";
    if (!form.department.trim()) errors.department = "Department is required.";
    if (!form.sector.trim()) errors.sector = "Sector is required.";
    if (!form.formats.length) errors.formats = "Select at least one data format.";
    if (!form.update_frequency)
      errors.update_frequency = "Update frequency is required.";
    if (!form.coverage) errors.coverage = "Coverage level is required.";
    if (!form.description.trim())
      errors.description = "Description is required.";
    if (!form.classification)
      errors.classification = "Classification is required.";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setApiError(null);
    setSuccess(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const payload = {
        title: form.title.trim(),
        department: form.department.trim(),
        sector: form.sector.trim(),
        formats: form.formats,
        update_frequency: form.update_frequency,
        coverage: form.coverage,
        description: form.description.trim(),
        classification: form.classification,
        tags: form.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };
      const created = await createDataset(payload);
      setSuccess(
        `Dataset "${created.title}" submitted successfully (ID: ${created.id}). It is pending review.`
      );
    } catch (err) {
      setApiError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setForm(emptyForm);
    setFieldErrors({});
    setApiError(null);
    setSuccess(null);
  }

  return (
    <>
      <h2 className="page-title">Register a New Dataset</h2>
      <p className="page-subtitle">
        Submit metadata for a dataset your department wants to publish in the
        registry.
      </p>

      {success && (
        <div className="alert alert-success">
          {success}
          <div className="form-actions" style={{ marginTop: "0.75rem" }}>
            <button type="button" className="btn btn-primary" onClick={handleReset}>
              Register another dataset
            </button>
          </div>
        </div>
      )}

      {!success && (
        <form className="form-card" onSubmit={handleSubmit} noValidate>
          {apiError && <div className="alert alert-error">{apiError}</div>}

          <div className="form-group">
            <label className="required" htmlFor="title">
              Dataset title
            </label>
            <input
              id="title"
              value={form.title}
              onChange={(e) => setField("title", e.target.value)}
            />
            {fieldErrors.title && (
              <p className="error">{fieldErrors.title}</p>
            )}
          </div>

          <div className="form-group">
            <label className="required" htmlFor="department">
              Department name
            </label>
            <input
              id="department"
              value={form.department}
              onChange={(e) => setField("department", e.target.value)}
            />
            {fieldErrors.department && (
              <p className="error">{fieldErrors.department}</p>
            )}
          </div>

          <div className="form-group">
            <label className="required" htmlFor="sector">
              Sector
            </label>
            <select
              id="sector"
              value={form.sector}
              onChange={(e) => setField("sector", e.target.value)}
            >
              <option value="">Select a sector</option>
              {sectors.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            {fieldErrors.sector && (
              <p className="error">{fieldErrors.sector}</p>
            )}
          </div>

          <div className="form-group">
            <span className="required">Data formats</span>
            <div className="formats-grid">
              {FORMAT_OPTIONS.map((f) => (
                <label key={f}>
                  <input
                    type="checkbox"
                    checked={form.formats.includes(f)}
                    onChange={() => toggleFormat(f)}
                  />
                  {f}
                </label>
              ))}
            </div>
            {fieldErrors.formats && (
              <p className="error">{fieldErrors.formats}</p>
            )}
          </div>

          <div className="form-group">
            <label className="required" htmlFor="update_frequency">
              How often is data updated?
            </label>
            <select
              id="update_frequency"
              value={form.update_frequency}
              onChange={(e) => setField("update_frequency", e.target.value)}
            >
              <option value="">Select frequency</option>
              {FREQUENCIES.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
            {fieldErrors.update_frequency && (
              <p className="error">{fieldErrors.update_frequency}</p>
            )}
          </div>

          <div className="form-group">
            <label className="required" htmlFor="coverage">
              Coverage level
            </label>
            <select
              id="coverage"
              value={form.coverage}
              onChange={(e) => setField("coverage", e.target.value)}
            >
              <option value="">Select coverage</option>
              {COVERAGE_LEVELS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {fieldErrors.coverage && (
              <p className="error">{fieldErrors.coverage}</p>
            )}
          </div>

          <div className="form-group">
            <label className="required" htmlFor="description">
              Description
            </label>
            <textarea
              id="description"
              value={form.description}
              onChange={(e) => setField("description", e.target.value)}
              placeholder="Describe what this dataset contains and who may use it."
            />
            {fieldErrors.description && (
              <p className="error">{fieldErrors.description}</p>
            )}
          </div>

          <div className="form-group">
            <label className="required" htmlFor="classification">
              Classification
            </label>
            <select
              id="classification"
              value={form.classification}
              onChange={(e) => setField("classification", e.target.value)}
            >
              <option value="">Select classification</option>
              {CLASSIFICATIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {fieldErrors.classification && (
              <p className="error">{fieldErrors.classification}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags (optional)</label>
            <input
              id="tags"
              placeholder="e.g. health, schools, revenue"
              value={form.tags}
              onChange={(e) => setField("tags", e.target.value)}
            />
            <p className="meta" style={{ marginTop: "0.25rem", fontSize: "0.85rem" }}>
              Separate multiple tags with commas.
            </p>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? "Submitting…" : "Submit for review"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleReset}
            >
              Clear form
            </button>
          </div>
        </form>
      )}
    </>
  );
}
