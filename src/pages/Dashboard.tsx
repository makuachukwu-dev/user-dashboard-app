import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FaChartBar } from "react-icons/fa";

function Dashboard() {
  const context = useContext(AuthContext);

  if (!context) throw new Error("AuthContext not found");

  const { user } = context;

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2 style={{ color: "green" }}>
        <FaChartBar style={{ color: "green" }} /> Dashboard
      </h2>

      <p>Welcome, <strong>{user?.username}</strong></p>

      <div style={{ marginTop: "20px" }}>
        {user?.role === "Admin" && (
          <div className="card">
            <h3 style={{ color: "green" }}>Admin Panel</h3>
            <p>Manage users, system data, and settings.</p>
          </div>
        )}

        {user?.role === "Editor" && (
          <div className="card">
            <h3 style={{ color: "orange" }}>Editor Workspace</h3>
            <p>Create and edit content.</p>
          </div>
        )}

        {user?.role === "Viewer" && (
          <div className="card">
            <h3 style={{ color: "gray" }}>Viewer Area</h3>
            <p>Read-only access to content.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;