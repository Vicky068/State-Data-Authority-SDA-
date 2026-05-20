import { Routes, Route, NavLink } from "react-router-dom";
import DiscoveryPortal from "./components/DiscoveryPortal";
import DatasetDetail from "./components/DatasetDetail";
import RegistrationForm from "./components/RegistrationForm";

export default function App() {
  return (
    <>
      <header className="app-header">
        <div className="app-header-inner">
          <div>
            <h1>SDA Metadata Registry</h1>
            <p>State Data Authority of Uttar Pradesh</p>
          </div>
          <nav className="nav-links">
            <NavLink to="/" end>
              Discover Datasets
            </NavLink>
            <NavLink to="/register">Register Dataset</NavLink>
          </nav>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<DiscoveryPortal />} />
          <Route path="/datasets/:id" element={<DatasetDetail />} />
          <Route path="/register" element={<RegistrationForm />} />
        </Routes>
      </main>
    </>
  );
}
