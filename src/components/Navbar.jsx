/*
 * Sticky navigation bar with active link highlighting, dark/light theme toggle,
 * login/register or user pill + logout, and a mobile hamburger menu.
 */
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { usePosts } from "../context/PostsContext";
import Avatar from "./Avatar";
import "../styles/Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = usePosts();
  const navigate = useNavigate();

  // CONCEPT: useState - tracks whether the mobile hamburger menu is open
  const [menuOpen, setMenuOpen] = useState(false);
  const isLoggedIn = Boolean(user);

  const navLinks = [
    { to: "/", label: "Home", end: true },
    { to: "/create", label: "Create" },
    ...(isLoggedIn ? [{ to: "/profile", label: "Profile" }] : []),
    { to: "/about", label: "About" },
  ];

  // CONCEPT: NavLink - receives isActive to highlight the current route
  const getNavClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    showToast("Logged out", "info");
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          MiniSocial
        </Link>

        <nav className="navbar-links" aria-label="Main navigation">
          {navLinks.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={getNavClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-right">
          <button type="button" className="theme-btn" onClick={toggleTheme}>
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>

          {/* CONCEPT: Conditional rendering - switches between user pill and auth links */}
          {isLoggedIn ? (
            <>
              <Link to="/profile" className="user-pill">
                <Avatar name={user.username} size="sm" />
                <span>{user.username}</span>
              </Link>
              <button
                type="button"
                className="btn btn-secondary btn-sm logout-btn-desktop"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <div className="auth-links">
              <Link to="/login" className="btn btn-secondary btn-sm">Log In</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </div>
          )}

          <button
            type="button"
            className="hamburger-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={getNavClass}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <div className="mobile-menu-footer">
            {isLoggedIn ? (
              <>
                <Link to="/profile" className="post-author-row" onClick={() => setMenuOpen(false)}>
                  <Avatar name={user.username} size="sm" />
                  <span>{user.username}</span>
                </Link>
                <button type="button" className="btn btn-secondary btn-sm" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <div className="auth-links" style={{ display: "flex" }}>
                <Link to="/login" className="btn btn-secondary btn-sm" onClick={() => setMenuOpen(false)}>
                  Log In
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
