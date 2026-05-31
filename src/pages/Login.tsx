import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FaLock } from "react-icons/fa";

type Role = "Admin" | "Editor" | "Viewer";

function Login() {
  const context = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [role, setRole] = useState<Role>("Viewer");

  if (!context) {
    throw new Error("AuthContext not found");
  }

  const { login } = context;

  // ✅ THIS IS NOW USED PROPERLY
  const handleLogin = () => {
    if (!username.trim()) return;

    login({ username, role });
    navigate("/dashboard");
  };

  return (
    <div className="page-center">
      <div className="card">
        <h2 style={{ color: "crimson" }}>
          <FaLock style={{ color: "crimson" }} /> Login
        </h2>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value as Role)}
        >
          <option value="Viewer">Viewer</option>
          <option value="Editor">Editor</option>
          <option value="Admin">Admin</option>
        </select>

        <br /><br />

        
        <button className="login-button" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;