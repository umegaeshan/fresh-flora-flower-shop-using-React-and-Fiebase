// Import Link to navigate between pages without reloading
import { Link } from 'react-router-dom';

// The Navbar component function
function Navbar() {
  return (
    // The main navigation container
    <nav>
      {/* Website Logo or Name */}
      <h2>Fresh Flora</h2>
      
      {/* Navigation Links */}
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/orders">Orders</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
      </ul>
    </nav>
  );
}

// Export the Navbar to use it in other files
export default Navbar;