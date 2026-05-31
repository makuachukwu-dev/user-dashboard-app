import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const context = useContext(AuthContext);
  const navigate = useNavigate();

  if (!context) {
    throw new Error("AuthContext not found");
  }

  const { user, logout } = context;

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px 20px",
        backgroundColor: "black",
        color: "white",
      }}
    >
      <div>
        <strong>Dashboard App</strong>
      </div>

      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <span>
          {user.username} ({user.role})
        </span>

        <Link to="/dashboard" style={{ color: "white" }}>
          Dashboard
        </Link>

        <Link to="/profile" style={{ color: "white" }}>
          Profile
        </Link>

        {user.role === "Admin" && (
          <Link to="/settings" style={{ color: "white" }}>
            Settings
          </Link>
        )}

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;