import { Navigate } from "react-router-dom";
function ProtectedRoutes({ children, role }) {
  const user = JSON.parse(
    localStorage.getItem("user")
  );
  // Check whether the user is logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  // Check whether the user has the required role
  if (role && user.role !== role) {
    if (user.role === "admin") {
      return <Navigate to="/admin" replace />;
    }
    return <Navigate to="/" replace />;
  }
  return children;
}
export default ProtectedRoutes;