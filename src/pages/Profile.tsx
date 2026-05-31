import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FaUser } from "react-icons/fa";

function Profile() {
  const context = useContext(AuthContext);

  if (!context) throw new Error("AuthContext not found");

  const { user } = context;

  return (
    <div className="page-center">
      <div className="card">
        <h2 style={{ color: "royalblue" }}>
          <FaUser style={{ color: "royalblue" }} /> Profile
        </h2>

        {user && (
          <>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p><strong>Account Type:</strong> {user.role}</p>
            <p><strong>Status:</strong> Active</p>
          </>
        )}
      </div>
    </div>
  );
}

export default Profile;