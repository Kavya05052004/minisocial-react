/*
 * Registration page: collects username and optional bio, validates duplicates,
 * saves the new user to localStorage, and logs them in.
 */
import { useState, useEffect } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../context/PostsContext";
import "../styles/Register.css";

function Register() {
  const { user, register } = useAuth();
  const { showToast } = usePosts();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Register — MiniSocial";
  }, []);

  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = username.trim();

    if (trimmed.length < 2) {
      setError("Username must be at least 2 characters.");
      return;
    }
    if (trimmed.length > 24) {
      setError("Username must be 24 characters or fewer.");
      return;
    }

    const result = register({ username: trimmed, bio });
    if (!result.success) {
      setError(result.error);
      return;
    }

    showToast(`Account created! Welcome, ${result.user.username}.`, "success");
    navigate("/", { replace: true });
  };

  return (
    <div className="card auth-card">
      <h1 className="page-title">Create Account</h1>
      <p className="auth-subtitle">Your account is saved locally in your browser.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="reg-username" className="form-label">Username</label>
          <input
            id="reg-username"
            type="text"
            className="form-input"
            placeholder="Choose a username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              if (error) setError("");
            }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="reg-bio" className="form-label">Short Bio (optional)</label>
          <textarea
            id="reg-bio"
            className="form-textarea"
            rows="2"
            maxLength={120}
            placeholder="Tell people what you're building..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>

        {error && <p className="form-error" style={{ marginBottom: "12px" }}>{error}</p>}

        <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
          Register
        </button>
      </form>

      <p className="auth-switch">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}

export default Register;
