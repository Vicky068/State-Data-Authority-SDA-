import { useNavigate } from "react-router-dom";

function classificationClass(c) {
  const key = (c || "").toLowerCase();
  if (key === "public") return "badge-public";
  if (key === "restricted") return "badge-restricted";
  if (key === "confidential") return "badge-confidential";
  return "badge-format";
}

export default function DatasetCard({ dataset }) {
  const navigate = useNavigate();

  return (
    <article
      className="dataset-card"
      onClick={() => navigate(`/datasets/${dataset.id}`)}
      onKeyDown={(e) => e.key === "Enter" && navigate(`/datasets/${dataset.id}`)}
      role="button"
      tabIndex={0}
    >
      <h3>{dataset.title}</h3>
      <p className="meta">{dataset.department}</p>
      <p className="meta">Sector: {dataset.sector}</p>
      <p className="meta">Last updated: {dataset.last_updated}</p>
      <div className="badge-row">
        {(dataset.formats || []).map((f) => (
          <span key={f} className="badge badge-format">
            {f}
          </span>
        ))}
        <span className={`badge ${classificationClass(dataset.classification)}`}>
          {dataset.classification}
        </span>
        <span className="badge badge-status">{dataset.status}</span>
      </div>
    </article>
  );
}
