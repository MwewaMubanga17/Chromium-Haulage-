import { useState } from "react";

const initialUserFormState = {
  name: "",
  email: "",
  password: "",
  phone: "",
  companyOrProject: "",
};

/**
 * UserRegistrationForm Component
 * Allows customers/clients to create an account to browse and hire trucks or heavy machinery.
 * Matches the User Mongoose schema (name, email, password, phone, companyOrProject).
 */
export default function UserRegistrationForm({ onUserRegistered }) {
  const [formData, setFormData] = useState(initialUserFormState);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle input changes cleanly across all fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit customer registration payload to the auth endpoint
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/user/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create customer account.");
      }

      setSuccess(
        `Welcome aboard, ${result.data.name}! Your account is ready to hire equipment.`,
      );
      setFormData(initialUserFormState);

      if (onUserRegistered) {
        onUserRegistered(result.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="container my-5" style={{ maxWidth: "720px" }}>
      <div
        className="card border-0 shadow-lg rounded-4 overflow-hidden"
        style={{
          backgroundColor: "#141923",
          color: "#f1f5f9",
          border: "1px solid rgba(148, 163, 184, 0.16)",
        }}
      >
        {/* Card Header */}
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
              Client Account
            </span>
            <h4 className="mb-0 fw-semibold">Create a Customer Account</h4>
          </div>
          <small className="text-secondary">Hire Trucks &amp; Machinery</small>
        </div>

        {/* Card Body */}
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
            <div className="row g-3">
              {/* Full Name (Required) */}
              <div className="col-md-6">
                <label
                  htmlFor="userName"
                  className="form-label small fw-medium text-light"
                >
                  Full Name <span className="text-warning">*</span>
                </label>
                <input
                  type="text"
                  className="form-control bg-dark text-light border-secondary"
                  id="userName"
                  name="name"
                  placeholder="e.g., Chanda Mwansa"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Email Address (Required) */}
              <div className="col-md-6">
                <label
                  htmlFor="userEmail"
                  className="form-label small fw-medium text-light"
                >
                  Email Address <span className="text-warning">*</span>
                </label>
                <input
                  type="email"
                  className="form-control bg-dark text-light border-secondary"
                  id="userEmail"
                  name="email"
                  placeholder="client@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Password (Required) */}
              <div className="col-md-6">
                <label
                  htmlFor="userPassword"
                  className="form-label small fw-medium text-light"
                >
                  Password <span className="text-warning">*</span>
                </label>
                <input
                  type="password"
                  className="form-control bg-dark text-light border-secondary"
                  id="userPassword"
                  name="password"
                  placeholder="Minimum 6 characters"
                  minLength={6}
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Phone Number (Optional) */}
              <div className="col-md-6">
                <label
                  htmlFor="userPhone"
                  className="form-label small fw-medium text-light"
                >
                  Phone Number{" "}
                  <span className="text-secondary">(Optional)</span>
                </label>
                <input
                  type="tel"
                  className="form-control bg-dark text-light border-secondary"
                  id="userPhone"
                  name="phone"
                  placeholder="e.g., +260 97 1234567"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              {/* Company or Project Name (Optional) */}
              <div className="col-12">
                <label
                  htmlFor="companyOrProject"
                  className="form-label small fw-medium text-light"
                >
                  Company or Site / Project Name{" "}
                  <span className="text-secondary">(Optional)</span>
                </label>
                <input
                  type="text"
                  className="form-control bg-dark text-light border-secondary"
                  id="companyOrProject"
                  name="companyOrProject"
                  placeholder="e.g., Lusaka Roadworks Phase II or Individual"
                  value={formData.companyOrProject}
                  onChange={handleChange}
                />
              </div>

              {/* Submit Button */}
              <div className="col-12 pt-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
                <small className="text-secondary">
                  Fields marked with <span className="text-warning">*</span> are
                  required.
                </small>
                <button
                  type="submit"
                  className="btn btn-warning fw-semibold px-4"
                  disabled={submitting}
                >
                  {submitting ? "Creating Account..." : "Register as Client"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
