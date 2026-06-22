import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// 1. Import Firebase tools for saving data
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase/config'; // Our database connection

import './OrderPage.css';

function OrderPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const allFlowers = [
    { id: 1, name: "Red Roses", category: "Roses", price: 1500, image: "https://via.placeholder.com/400x300/FFCCCC/FF0000?text=Red+Roses" },
    { id: 2, name: "White Lilies", category: "Lilies", price: 2000, image: "https://via.placeholder.com/400x300/F0F0F0/000000?text=White+Lilies" },
    { id: 3, name: "Yellow Sunflowers", category: "Sunflowers", price: 1200, image: "https://via.placeholder.com/400x300/FFFFCC/FFA500?text=Sunflowers" },
    { id: 4, name: "Pink Roses", category: "Roses", price: 1600, image: "https://via.placeholder.com/400x300/FFB6C1/FF1493?text=Pink+Roses" },
    { id: 5, name: "Purple Orchids", category: "Orchids", price: 2500, image: "https://via.placeholder.com/400x300/E6E6FA/800080?text=Orchids" },
  ];

  const selectedFlower = allFlowers.find(flower => flower.id === parseInt(id));

  if (!selectedFlower) {
    return <h2 className="error-message">Flower not found!</h2>;
  }

  const totalPrice = selectedFlower.price * quantity;

  // 2. Make the function "async" because internet operations take time
  const handlePlaceOrder = async () => {
    try {
      // 3. Add a new document (file) to the "orders" collection (folder)
      await addDoc(collection(db, "orders"), {
        name: selectedFlower.name,
        price: selectedFlower.price,
        quantity: quantity,
        // We save the time to know when the order was placed
        createdAt: new Date() 
      });

      alert(`Successfully placed order for ${quantity} ${selectedFlower.name}!`);
      navigate('/orders');
      
    } catch (error) {
      // 4. If something goes wrong, show an error
      console.error("Error adding document: ", error);
      alert("Failed to place order. Please try again.");
    }
  };
  
  return (
    <div className="order-page-container">
      <div className="order-card">
        
        {/* Left side: Flower Image */}
        <div className="order-image">
          <img src={selectedFlower.image} alt={selectedFlower.name} />
        </div>

        {/* Right side: Order Details & Controls */}
        <div className="order-details">
          <h2>{selectedFlower.name}</h2>
          <p className="unit-price">Price per item: Rs. {selectedFlower.price}</p>
          
          {/* Quantity Controls */}
          <div className="quantity-control">
            <label>Quantity:</label>
            {/* Decrease button (cannot go below 1) */}
            <button 
              onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
              className="qty-btn"
            > - </button>
            
            <span className="qty-display">{quantity}</span>
            
            {/* Increase button */}
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="qty-btn"
            > + </button>
          </div>

          {/* Total Price Display */}
          <div className="total-price-box">
            <h3>Total: Rs. {totalPrice}</h3>
          </div>

          {/* Place Order Button */}
          <button onClick={handlePlaceOrder} className="confirm-order-btn">
            Confirm Order
          </button>
        </div>

      </div>
    </div>
  );
}

export default OrderPage;