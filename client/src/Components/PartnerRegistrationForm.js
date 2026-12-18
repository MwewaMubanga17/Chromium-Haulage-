import { useState } from "react";

const initialFormState = {
  // Fleet Manager account details (for initial partner registration)
  name: "",
  companyName: "",
  email: "",
  password: "",
  // First vehicle / heavy machine details
  vehicle: "",
  payload: "",
  type: "truck",
  rate: "",
  pricingUnit: "per_km",
  description: "",
};

export default function AddAssetForm({ onAssetAdded }) {
  const [formData, setFormData] = useState(initialFormState);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = { ...prev, [name]: value };

      if (name === "type") {
        updated.pricingUnit = value === "yellow_machine" ? "per_day" : "per_km";
      }

      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      // Step 1: Register Fleet Manager account (backend hashes password with bcryptjs)
      const managerResponse = await fetch(
        "http://localhost:5000/api/auth/fleet-manager/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            companyName: formData.companyName,
            email: formData.email,
            password: formData.password,
          }),
        },
      );

      const managerResult = await managerResponse.json();

      if (!managerResponse.ok) {
        throw new Error(
          managerResult.message || "Failed to register fleet manager",
        );
      }

      // Step 2: Register the initial vehicle/asset linked to that FleetManager's ID
      const assetResponse = await fetch("http://localhost:5000/api/assets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fleetManager: managerResult.data._id,
          vehicle: formData.vehicle,
          payload: formData.payload,
          type: formData.type,
          rate: Number(formData.rate),
          pricingUnit: formData.pricingUnit,
          description: formData.description,
        }),
      });

      const assetResult = await assetResponse.json();

      if (!assetResponse.ok) {
        throw new Error(assetResult.message || "Failed to add vehicle/asset");
      }

      setSuccess(
        `Welcome ${managerResult.data.name}! ${assetResult.data.vehicle} registered in the fleet catalog.`,
      );
      setFormData(initialFormState);

      if (onAssetAdded) {
        onAssetAdded(assetResult.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const unitLabel =
    formData.pricingUnit === "per_day"
      ? "per day"
      : formData.pricingUnit === "per_hour"
        ? "per hour"
        : "per km";

  return (
    <section className="container my-5" style={{ maxWidth: "820px" }}>
      <div
        className="card border-0 shadow-lg rounded-4 overflow-hidden"
        style={{
          backgroundColor: "#141923",
          color: "#f1f5f9",
          border: "1px solid rgba(148, 163, 184, 0.16)",
        }}
      >
        <div
          className="px-4 py-3 d-flex flex-wrap justify-content-between align-items-center gap-2"
          style={{
            backgroundColor: "#0f131b",
            borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
          }}
        >
          <div>
            <span
              className="badge text-uppercase mb-1"
              style={{
                backgroundColor: "rgba(245, 158, 11, 0.15)",
                color: "#fbbf24",
                letterSpacing: "0.06em",
              }}
            >
              Fleet Onboarding
            </span>
            <h4 className="mb-0 fw-semibold">
              Register Fleet Manager &amp; First Asset
            </h4>
          </div>
          <small className="text-secondary">Live MongoDB Sync</small>
        </div>

        <div className="card-body p-4 text-start">
          {error && (
            <div
              className="alert alert-danger rounded-3 py-2 px-3"
              role="alert"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              className="alert rounded-3 py-2 px-3 d-flex align-items-center justify-content-between"
              style={{
                backgroundColor: "rgba(16, 185, 129, 0.14)",
                border: "1px solid rgba(16, 185, 129, 0.35)",
                color: "#6ee7b7",
              }}
              role="alert"
            >
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Section 1: Fleet Manager Account Credentials */}
            <h6
              className="text-uppercase small fw-semibold mb-3"
              style={{ color: "#fbbf24", letterSpacing: "0.06em" }}
            >
              Fleet Manager Details
            </h6>

            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <label
                  htmlFor="name"
                  className="form-label small fw-medium text-light"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  className="form-control bg-dark text-light border-secondary"
                  id="name"
                  name="name"
                  placeholder="e.g., Mwewa Mubanga"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label
                  htmlFor="companyName"
                  className="form-label small fw-medium text-light"
                >
                  Company / Fleet Name
                </label>
                <input
                  type="text"
                  className="form-control bg-dark text-light border-secondary"
                  id="companyName"
                  name="companyName"
                  placeholder="e.g., Chromium Logistics Ltd"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label
                  htmlFor="email"
                  className="form-label small fw-medium text-light"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control bg-dark text-light border-secondary"
                  id="email"
                  name="email"
                  placeholder="manager@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label
                  htmlFor="password"
                  className="form-label small fw-medium text-light"
                >
                  Password
                </label>
                <input
                  type="password"
                  className="form-control bg-dark text-light border-secondary"
                  id="password"
                  name="password"
                  placeholder="Create a secure password"
                  minLength={6}
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <hr className="border-secondary opacity-25 my-4" />

            {/* Section 2: Initial Vehicle / Heavy Machine Details */}
            <h6
              className="text-uppercase small fw-semibold mb-3"
              style={{ color: "#fbbf24", letterSpacing: "0.06em" }}
            >
             Vehicle or Heavy Machine
            </h6>

            <div className="row g-3">
              <div className="col-md-7">
                <label
                  htmlFor="vehicle"
                  className="form-label small fw-medium text-light"
                >
                  Asset / Model Name
                </label>
                <input
                  type="text"
                  className="form-control bg-dark text-light border-secondary"
                  id="vehicle"
                  name="vehicle"
                  placeholder="e.g., 30-Ton Flatbed or CAT D6 Dozer"
                  value={formData.vehicle}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-5">
                <label
                  htmlFor="type"
                  className="form-label small fw-medium text-light"
                >
                  Equipment Class
                </label>
                <select
                  className="form-select bg-dark text-light border-secondary"
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="truck">Haulage Truck</option>
                  <option value="yellow_machine">Yellow Machine</option>
                  <option value="heavy_duty">Heavy-Duty Rig</option>
                </select>
              </div>

              <div className="col-md-4">
                <label
                  htmlFor="payload"
                  className="form-label small fw-medium text-light"
                >
                  Capacity / Payload
                </label>
                <input
                  type="text"
                  className="form-control bg-dark text-light border-secondary"
                  id="payload"
                  name="payload"
                  placeholder="e.g., 30 Tons"
                  value={formData.payload}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label
                  htmlFor="pricingUnit"
                  className="form-label small fw-medium text-light"
                >
                  Billing Unit
                </label>
                <select
                  className="form-select bg-dark text-light border-secondary"
                  id="pricingUnit"
                  name="pricingUnit"
                  value={formData.pricingUnit}
                  onChange={handleChange}
                >
                  <option value="per_km">Per Kilometer (per_km)</option>
                  <option value="per_day">Per Day (per_day)</option>
                  <option value="per_hour">Per Hour (per_hour)</option>
                </select>
              </div>

              <div className="col-md-4">
                <label
                  htmlFor="rate"
                  className="form-label small fw-medium text-light"
                >
                  Rate ({unitLabel})
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-secondary bg-opacity-25 text-light border-secondary">
                    ZMW
                  </span>
                  <input
                    type="number"
                    className="form-control bg-dark text-light border-secondary"
                    id="rate"
                    name="rate"
                    placeholder="45"
                    min="0"
                    step="any"
                    value={formData.rate}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="col-12">
                <label
                  htmlFor="description"
                  className="form-label small fw-medium text-light"
                >
                  Specs &amp; Operational Notes
                </label>
                <textarea
                  className="form-control bg-dark text-light border-secondary"
                  id="description"
                  name="description"
                  rows="3"
                  placeholder="Axle setup, blade/bucket specs, route notes, or availability..."
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12 pt-2 d-flex justify-content-between align-items-center">
                <span className="small text-secondary">
                  Billing preview:{" "}
                  <strong className="text-light">{formData.rate || "0"}</strong>{" "}
                  {unitLabel}
                </span>
                <button
                  type="submit"
                  className="btn btn-warning fw-semibold px-4"
                  disabled={submitting}
                >
                  {submitting ? "Registering..." : "Create Account & Publish"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
