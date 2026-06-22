// Import Link to navigate between pages
import { Link } from 'react-router-dom';

// Import our new CSS file
import './Navbar.css';

function Navbar() {
  return (
    // Added a className "navbar"
    <nav className="navbar">
      
      {/* Added a className "navbar-logo" */}
      <h2 className="navbar-logo">Fresh Flora</h2>
      
      {/* Added a className "navbar-links" */}
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/orders">Orders</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;