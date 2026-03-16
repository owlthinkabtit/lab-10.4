import { useAuth } from "../context/AuthContext"

function LoginPage() {
  const { login, isAuthenticated } = useAuth();

  return(
    <div>
      <h1>Login Page</h1>
      {isAuthenticated ? <p>You are logged in!</p> : <button onClick={login}>Login</button>}
    </div>
  )
}

export default LoginPage;