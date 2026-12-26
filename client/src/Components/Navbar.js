import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark px-4 py-3 shadow-sm"
      style={{
        backgroundColor: "#0f131b",
        borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
      }}
    >
      <div className="container">
        <Link
          className="navbar-brand fw-bold text-uppercase"
          to="/"
          style={{ letterSpacing: "0.06em", color: "#fbbf24" }}
        >
          Chromium Haulage
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#chromiumNavbar"
          aria-controls="chromiumNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="chromiumNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3 gap-lg-2">
            <li className="nav-item">
              <Link className="nav-link text-light" to="/Homescreen">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" to="/services">
                Services
              </Link>
            </li>
          </ul>

          <div className="d-flex flex-wrap gap-2">
            <Link
              to="/register/customer"
              className="btn btn-outline-light btn-sm px-3"
            >
              Hire Equipment
            </Link>
            <Link
              to="/register/partner"
              className="btn btn-warning btn-sm fw-semibold px-3 text-dark"
            >
              List Equipment
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}