import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';

// 1. Import Products Page
import Products from './pages/Products'; 

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* 2. Replace the h1 tag with our Products component */}
        <Route path="/products" element={<Products />} />
        
        <Route path="/orders" element={<h1>Orders Page</h1>} />
        <Route path="/about" element={<h1>About Us</h1>} />
        <Route path="/contact" element={<h1>Contact Us</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;