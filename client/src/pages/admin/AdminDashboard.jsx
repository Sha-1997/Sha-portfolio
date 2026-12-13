
import { useAuth } from "../../context/AuthContext";

function AdminDashboard() {
  const { admin, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#09090f",
      color: "white",
      padding: "40px",
      fontFamily: "Arial",
    }}>
      <h1>Admin Dashboard</h1>

      <p>Welcome, {admin?.name}!</p>

      <p>Email: {admin?.email}</p>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default AdminDashboard;
