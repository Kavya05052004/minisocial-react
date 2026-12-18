/*
 * 404 Not Found page shown for unknown URLs (*).
 */
import { useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/NotFound.css";

function NotFound() {
  useEffect(() => {
    document.title = "404 Not Found — MiniSocial";
  }, []);

  return (
    <div className="card not-found-card">
      <p className="not-found-code">404</p>
      <h1 className="page-title">Page Not Found</h1>
      <p>The page you are looking for doesn&apos;t exist or was moved.</p>
      <Link to="/" className="btn btn-primary">Go Back Home</Link>
    </div>
  );
}

export default NotFound;
