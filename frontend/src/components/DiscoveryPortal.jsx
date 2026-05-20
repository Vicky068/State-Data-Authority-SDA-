import { useEffect, useState } from "react";
import { fetchDatasets, fetchSectors } from "../api";
import DatasetCard from "./DatasetCard";

const CLASSIFICATIONS = ["Public", "Restricted", "Confidential"];

export default function DiscoveryPortal() {
  const [datasets, setDatasets] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sector, setSector] = useState("");
  const [classification, setClassification] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchSectors()
      .then((data) => setSectors(data.sectors))
      .catch(() => {});
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      fetchDatasets({
        sector: sector || undefined,
        classification: classification || undefined,
        search: search || undefined,
      })
        .then((data) => {
          if (cancelled) return;
          setDatasets(data.datasets);
          setCount(data.count);
        })
        .catch((err) => {
          if (!cancelled) setError(err.message);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, search ? 300 : 0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [sector, classification, search]);

  return (
    <>
      <h2 className="page-title">Dataset Discovery Portal</h2>
      <p className="page-subtitle">
        Search and explore datasets registered by UP government departments.
      </p>

      <div className="filters-bar">
        <label className="search-field">
          Search by title or description
          <input
            type="search"
            placeholder="e.g. health, land records..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <label>
          Sector
          <select value={sector} onChange={(e) => setSector(e.target.value)}>
            <option value="">All sectors</option>
            {sectors.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label>
          Classification
          <select
            value={classification}
            onChange={(e) => setClassification(e.target.value)}
          >
            <option value="">All classifications</option>
            {CLASSIFICATIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <p className="loading">Loading datasets…</p>
      ) : (
        <>
          <p className="results-count">
            {count} dataset{count !== 1 ? "s" : ""} found
          </p>
          {datasets.length === 0 ? (
            <div className="empty-state">
              <p>
                <strong>No datasets found</strong>
              </p>
              <p>
                {sector || classification || search
                  ? "Try changing your filters or search terms."
                  : "No datasets are registered yet."}
              </p>
            </div>
          ) : (
            <div className="dataset-grid">
              {datasets.map((d) => (
                <DatasetCard key={d.id} dataset={d} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}
