import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function NavBar() {
  const { isAuthenticated, logout } = useAuth();

  return(
    <nav style={{ display: 'flex', gap: '10px', listStyle: 'none' }}>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/posts">Blog Posts</Link></li>
      
      {isAuthenticated ? (
        <>
          <li><Link to="/admin">Admin</Link></li>
          <li><button onClick={logout}>Logout</button></li>
        </>
      ) : (
        <li><Link to="/login">Login</Link></li>
      ) 
      }
    </nav>
  );
}

export default NavBar;