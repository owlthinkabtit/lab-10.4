import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"



function AdminPage() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  return(
    <div>
      <h1>Welcome to the Admin Dashboard</h1>;
      <p>ADMINS ONLY CUZ THIS IS SECRET!</p>
    </div>
  )
}

export default AdminPage