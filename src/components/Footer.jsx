/*
 * Shared page footer rendered inside MainLayout below the main content.
 */
import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>MiniSocial — Built with React, Vite &amp; React Router</p>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/create">New Post</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
