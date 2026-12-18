/*
 * Fake login page (username only) with validation, quick demo user buttons,
 * and redirect back to the route the user originally tried to visit.
 */
import { useState, useEffect } from "react";
import { Link, Navigate, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../context/PostsContext";
import "../styles/Login.css";

function Login() {
  const { user, login } = useAuth();
  const { showToast } = usePosts();
  const navigate = useNavigate();
  const location = useLocation();

  // CONCEPT: useState - stores the controlled username input and validation error
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Log In — MiniSocial";
  }, []);

  if (user) {
    return <Navigate to="/" replace />;
  }

  const redirectPath = location.state?.from?.pathname || "/";

  const handleLogin = (name) => {
    const loggedInUser = login(name);
    showToast(`Welcome back, ${loggedInUser.username}!`, "success");
    // CONCEPT: useNavigate - redirects user programmatically after login
    navigate(redirectPath, { replace: true });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = username.trim();
    if (trimmed.length < 2) {
      setError("Username must be at least 2 characters.");
      return;
    }
    handleLogin(trimmed);
  };

  return (
    <div className="card auth-card">
      <h1 className="page-title">Log in to MiniSocial</h1>
      <p className="auth-subtitle">
        Enter any username to try the app — no password needed.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="login-username" className="form-label">Username</label>
          <input
            id="login-username"
            type="text"
            className="form-input"
            placeholder="e.g. priya_dev"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              if (error) setError("");
            }}
          />
          {error && <span className="form-error">{error}</span>}
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
          Log In
        </button>
      </form>

      <div className="demo-users">
        <p className="demo-users-label">Quick demo accounts:</p>
        <div className="demo-users-list">
          {["priya_dev", "arjun_codes", "sneha_ui"].map((name) => (
            <button
              key={name}
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => handleLogin(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <p className="auth-switch">
        New here? <Link to="/register">Create an account</Link>
      </p>
    </div>
  );
}

export default Login;
