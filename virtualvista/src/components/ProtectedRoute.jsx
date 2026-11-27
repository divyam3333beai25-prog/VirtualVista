import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

// ============================================================================
// SYLLABUS REFERENCE: Lectures 37-42 (Protected Routes & Route Guards)
// Purpose: Protects routes that require user authentication. If the user is
// not logged in, they are redirected to /login with state remembering where
// they were trying to go.
// ============================================================================

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to /login and preserve current location in state
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

export default ProtectedRoute;
