import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { loginUser, errorMessage } from "../services/api.js";

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = location.state?.message;
  const redirectTo = location.state?.from || "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await loginUser(form);
      onLogin(res.data);
      navigate(redirectTo);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="form-box">
      <h2>Login</h2>

      {successMessage && !error && (
        <p className="alert-success" role="status">
          {successMessage}
        </p>
      )}

      {error && (
        <p className="alert-error" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            name="email"
            type="email"
            placeholder="jane@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="muted" style={{ marginTop: "16px", marginBottom: 0 }}>
        No account? <Link to="/register">Register</Link>
      </p>
    </section>
  );
}