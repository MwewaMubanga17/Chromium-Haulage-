import { useState } from "react";
import Navbar from "./Components/Navbar";
import PartnerRegistrationForm from "./Components/PartnerRegistrationForm";
import UserRegistrationForm from "./Components/UserRegistrationForm";
import "./App.css";

function App() {
  // Switch between "customer" (User) and "fleet_manager" (Partner) views
  const [activeView, setActiveView] = useState("customer");

  return (
    <div className="App min-vh-100" style={{ backgroundColor: "#0b0f17" }}>
      <Navbar />

      {/* Role Switcher Bar so you can test both Customer & Fleet Manager forms */}
      <div className="container pt-4">
        <div
          className="d-inline-flex p-1 rounded-3"
          style={{
            backgroundColor: "#141923",
            border: "1px solid rgba(148, 163, 184, 0.16)",
          }}
        >
          <button
            type="button"
            className={`btn btn-sm px-3 fw-semibold ${
              activeView === "customer" ? "btn-warning text-dark" : "text-light"
            }`}
            onClick={() => setActiveView("customer")}
          >
            Hire Equipment
          </button>

          <button
            type="button"
            className={`btn btn-sm px-3 fw-semibold ${
              activeView === "fleet_manager"
                ? "btn-warning text-dark"
                : "text-light"
            }`}
            onClick={() => setActiveView("fleet_manager")}
          >
            List Equipment
          </button>
        </div>
      </div>

      {/* Render the selected registration component */}
      {activeView === "customer" ? (
        <UserRegistrationForm />
      ) : (
        <PartnerRegistrationForm />
      )}
    </div>
  );
}

export default App;