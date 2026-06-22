import { Link } from 'react-router-dom';
import { auth } from '../firebase/config';
import { signOut } from 'firebase/auth';
import { useEffect, useState } from 'react';
import './Navbar.css';

function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <h2 className="navbar-logo">Fresh Flora</h2>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/orders">Orders</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
        <li>
          {user ? (
            <button onClick={handleLogout} className="auth-btn">Logout</button>
          ) : (
            <div style={{ display: 'flex', gap: '10px' }}>
              <Link to="/login" className="auth-btn">Login</Link>
            </div>
          )}
        </li>
      </ul>
    </nav>
  );
}
export default Navbar;