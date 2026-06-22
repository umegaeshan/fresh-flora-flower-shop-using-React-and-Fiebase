import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import OrderPage from './pages/OrderPage';
import Login from './pages/Login'; // Login page එක import කරලා තියෙන්න ඕනේ
import AdminDashboard from './pages/AdminDashboard'; // Dashboard එක import කරන්න
import ProtectedRoute from './components/ProtectedRoute'; // ProtectedRoute එක import කරන්න

// 1. Import the new Orders Page
import Orders from './pages/Orders';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/order/:id" element={<OrderPage />} />
        
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
          } />

        {/* 2. Replace the h1 with our new Orders component */}
        <Route path="/orders" element={<Orders />} />
        
        <Route path="/about" element={<h1>About Us</h1>} />
        <Route path="/contact" element={<h1>Contact Us</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;