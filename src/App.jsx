// Import routing tools
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Import our Navbar component
import Navbar from './components/Navbar';

function App() {
  return (
    // BrowserRouter wraps our whole app to enable routing
    <BrowserRouter>
      {/* Navbar will show on every page */}
      <Navbar />
      
      {/* Where our page content will go */}
      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/products" element={<h1>Products Page</h1>} />
        <Route path="/orders" element={<h1>Orders Page</h1>} />
        <Route path="/about" element={<h1>About Us</h1>} />
        <Route path="/contact" element={<h1>Contact Us</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;