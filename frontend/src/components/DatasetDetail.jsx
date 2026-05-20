import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchDataset } from "../api";

function classificationClass(c) {
  const key = (c || "").toLowerCase();
  if (key === "public") return "badge-public";
  if (key === "restricted") return "badge-restricted";
  if (key === "confidential") return "badge-confidential";
  return "badge-format";
}

function formatNumber(n) {
  if (n == null) return "—";
  return Number(n).toLocaleString("en-IN");
}

export default function DatasetDetail() {
  const { id } = useParams();
  const [dataset, setDataset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchDataset(id)
      .then(setDataset)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="loading">Loading dataset details…</p>;
  if (error) {
    return (
      <>
        <Link to="/" className="back-link">
          ← Back to discovery
        </Link>
        <div className="alert alert-error">{error}</div>
      </>
    );
  }

  return (
    <>
      <Link to="/" className="back-link">
        ← Back to discovery
      </Link>
      <h2 className="page-title">{dataset.title}</h2>
      <p className="page-subtitle">Dataset ID: {dataset.id}</p>

      <div className="detail-panel">
        <div className="badge-row" style={{ marginBottom: "1rem" }}>
          {(dataset.formats || []).map((f) => (
            <span key={f} className="badge badge-format">
              {f}
            </span>
          ))}
          <span
            className={`badge ${classificationClass(dataset.classification)}`}
          >
            {dataset.classification}
          </span>
          <span className="badge badge-status">{dataset.status}</span>
        </div>

        <dl>
          <dt>Department</dt>
          <dd>{dataset.department}</dd>
          <dt>Sector</dt>
          <dd>{dataset.sector}</dd>
          <dt>Description</dt>
          <dd>{dataset.description}</dd>
          <dt>Update frequency</dt>
          <dd>{dataset.update_frequency}</dd>
          <dt>Last updated</dt>
          <dd>{dataset.last_updated}</dd>
          <dt>Record count</dt>
          <dd>{formatNumber(dataset.record_count)}</dd>
          <dt>Coverage</dt>
          <dd>{dataset.coverage}</dd>
          <dt>Tags</dt>
          <dd>
            {(dataset.tags || []).length
              ? dataset.tags.join(", ")
              : "—"}
          </dd>
          <dt>Status</dt>
          <dd>{dataset.status}</dd>
        </dl>
      </div>
    </>
  );
}
