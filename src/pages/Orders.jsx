// Import useState to manage the orders list dynamically
import { useState } from 'react';
import './Orders.css';

function Orders() {
  // 1. Put the initial mock data inside useState so we can add/delete/edit them
  const [myOrders, setMyOrders] = useState([
    { id: 101, name: "Red Roses", price: 1500, quantity: 2 },
    { id: 102, name: "Yellow Sunflowers", price: 1200, quantity: 1 },
    { id: 103, name: "Purple Orchids", price: 2500, quantity: 3 }
  ]);

  // 2. Function to delete an order
  const handleDelete = (orderId) => {
    // filter() keeps only the orders that DO NOT match the clicked orderId
    const updatedOrders = myOrders.filter(order => order.id !== orderId);
    setMyOrders(updatedOrders);
  };

  // 3. Function to update quantity (Edit)
  const handleQuantityChange = (orderId, newQuantity) => {
    // If quantity goes below 1, we don't allow it
    if (newQuantity < 1) return;

    // map() goes through each order and updates the quantity of the specific order
    const updatedOrders = myOrders.map(order => {
      if (order.id === orderId) {
        return { ...order, quantity: newQuantity }; // Update quantity
      }
      return order; // Keep other orders as they are
    });
    
    setMyOrders(updatedOrders);
  };

  // 4. Calculate the grand total dynamically
  const grandTotal = myOrders.reduce((total, order) => {
    return total + (order.price * order.quantity);
  }, 0);

  return (
    <div className="orders-container">
      <h2>My Orders</h2>
      
      {/* If there are no orders, show a message */}
      {myOrders.length === 0 ? (
        <p className="no-orders">You have no orders yet!</p>
      ) : (
        <>
          <div className="table-wrapper">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Unit Price</th>
                  <th>Quantity</th>
                  <th>Total Price</th>
                  <th>Actions</th> {/* New Column for Buttons */}
                </tr>
              </thead>
              <tbody>
                {myOrders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.name}</td>
                    <td>Rs. {order.price}</td>
                    
                    {/* Quantity Selector (Edit Controls) */}
                    <td>
                      <div className="table-qty-control">
                        <button 
                          onClick={() => handleQuantityChange(order.id, order.quantity - 1)}
                          className="table-qty-btn"
                        >-</button>
                        <span className="table-qty-value">{order.quantity}</span>
                        <button 
                          onClick={() => handleQuantityChange(order.id, order.quantity + 1)}
                          className="table-qty-btn"
                        >+</button>
                      </div>
                    </td>

                    <td className="row-total">Rs. {order.price * order.quantity}</td>
                    
                    {/* Delete Button */}
                    <td>
                      <button 
                        onClick={() => handleDelete(order.id)} 
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grand-total-box">
            <h3>Grand Total: Rs. {grandTotal}</h3>
          </div>
        </>
      )}
    </div>
  );
}

export default Orders;