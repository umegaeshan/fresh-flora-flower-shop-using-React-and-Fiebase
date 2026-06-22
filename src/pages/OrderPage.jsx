// Import useState for quantity, and routing tools to get URL data and navigate
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './OrderPage.css';

function OrderPage() {
  // 1. Get the flower ID from the URL
  const { id } = useParams();
  
  // 2. Tool to redirect the user to another page later
  const navigate = useNavigate();

  // 3. State to keep track of how many flowers the user wants
  const [quantity, setQuantity] = useState(1);

  // 4. Temporary flower data (Notice prices are numbers now, not text)
  const allFlowers = [
    { id: 1, name: "Red Roses", category: "Roses", price: 1500, image: "https://via.placeholder.com/400x300/FFCCCC/FF0000?text=Red+Roses" },
    { id: 2, name: "White Lilies", category: "Lilies", price: 2000, image: "https://via.placeholder.com/400x300/F0F0F0/000000?text=White+Lilies" },
    { id: 3, name: "Yellow Sunflowers", category: "Sunflowers", price: 1200, image: "https://via.placeholder.com/400x300/FFFFCC/FFA500?text=Sunflowers" },
    { id: 4, name: "Pink Roses", category: "Roses", price: 1600, image: "https://via.placeholder.com/400x300/FFB6C1/FF1493?text=Pink+Roses" },
    { id: 5, name: "Purple Orchids", category: "Orchids", price: 2500, image: "https://via.placeholder.com/400x300/E6E6FA/800080?text=Orchids" },
  ];

  // 5. Find the specific flower by matching the ID
  const selectedFlower = allFlowers.find(flower => flower.id === parseInt(id));

  // 6. If someone types a wrong ID in the URL, show this
  if (!selectedFlower) {
    return <h2 className="error-message">Flower not found!</h2>;
  }

  // 7. Calculate total price dynamically
  const totalPrice = selectedFlower.price * quantity;

  // 8. Function to handle when the user clicks "Confirm Order"
  const handlePlaceOrder = () => {
    // Show a temporary success message
    alert(`Successfully placed order for ${quantity} ${selectedFlower.name}!`);
    
    // Redirect the user to the Orders page
    navigate('/orders');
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