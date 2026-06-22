import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

// Import our new Home page component
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Replace the h1 tag with our Home component */}
        <Route path="/" element={<Home />} />
        
        <Route path="/products" element={<h1>Products Page</h1>} />
        <Route path="/orders" element={<h1>Orders Page</h1>} />
        <Route path="/about" element={<h1>About Us</h1>} />
        <Route path="/contact" element={<h1>Contact Us</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;