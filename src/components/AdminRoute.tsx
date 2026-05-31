import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function AdminRoute({ children }: { children: React.ReactElement }) {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("AuthContext not found");
  }

  const { user } = context;

  if (!user || user.role !== "Admin") {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

export default AdminRoute;