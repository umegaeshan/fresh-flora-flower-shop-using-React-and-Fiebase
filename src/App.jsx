import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';

// 1. Import the new Order Page
import OrderPage from './pages/OrderPage';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        
        {/* 2. Add the route for the specific order. :id means it's dynamic (changes based on flower) */}
        <Route path="/order/:id" element={<OrderPage />} />
        
        <Route path="/orders" element={<h1>Orders Page</h1>} />
        <Route path="/about" element={<h1>About Us</h1>} />
        <Route path="/contact" element={<h1>Contact Us</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;