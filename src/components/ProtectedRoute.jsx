/*
 * Route guard wrapper that redirects unauthenticated users to /login
 * while remembering where they originally tried to visit.
 */
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// CONCEPT: Protected route - redirects logged-out visitors to /login while saving origin
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // Pass current location in router state so Login can redirect back after sign-in
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

export default ProtectedRoute;
