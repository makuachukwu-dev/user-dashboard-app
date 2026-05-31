import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FaCog } from "react-icons/fa";

function Settings() {
  const context = useContext(AuthContext);

  if (!context) throw new Error("AuthContext not found");

  const { user } = context;

  if (user?.role !== "Admin") {
    return <h2 style={{ textAlign: "center" }}>Access Denied</h2>;
  }

  return (
    <div className="page-center">
      <div className="card">
        <h2 style={{ color: "purple" }}>
          <FaCog style={{ color: "purple" }} /> Settings
        </h2>

        <p>Manage system preferences.</p>
        <p>• Change password</p>
        <p>• Notifications</p>
        <p>• Privacy</p>
      </div>
    </div>
  );
}

export default Settings;