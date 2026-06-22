// 1. Import useEffect to run code when the page loads
import { useState, useEffect } from 'react';
// 2. Import tools to read data from Firebase
// මේ විදිහට import එක update කරන්න
import { collection, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import './Orders.css';

function Orders() {
  // 3. Start with an empty list instead of fake data
  const [myOrders, setMyOrders] = useState([]);

  // 4. useEffect runs this code automatically as soon as the Orders page is opened
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        // Go to the "orders" folder in our database and get all documents
        const querySnapshot = await getDocs(collection(db, "orders"));
        
        // Loop through the documents and format them into an array
        const ordersList = querySnapshot.docs.map(doc => ({
          id: doc.id, // Firebase generates a unique ID for each order
          ...doc.data() // Get the rest of the data (name, price, quantity)
        }));
        
        // Save the fetched data to our state
        setMyOrders(ordersList);
      } catch (error) {
        console.error("Error fetching orders: ", error);
      }
    };

    // Call the function
    fetchOrders();
  }, []); // The empty brackets mean "run this only once when the page loads"


// 2. Function to delete an order
const handleDelete = async (orderId) => {
    try {
      // 1. Firebase එකෙන් අදාල document එක delete කරන්න
      await deleteDoc(doc(db, "orders", orderId));
      
      // 2. ඊට පස්සේ Screen එකෙන් update කරන්න
      setMyOrders(myOrders.filter(order => order.id !== orderId));
    } catch (error) {
      console.error("Error deleting order: ", error);
    }
  };

  // 3. Function to update quantity
  const handleQuantityChange = async (orderId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      // 1. Database එකේ දත්ත update කරන්න
      const orderRef = doc(db, "orders", orderId);
      await updateDoc(orderRef, {
        quantity: newQuantity
      });

      // 2. Screen එකේ දත්ත update කරන්න
      setMyOrders(myOrders.map(order => 
        order.id === orderId ? { ...order, quantity: newQuantity } : order
      ));
    } catch (error) {
      console.error("Error updating order: ", error);
    }
  };

  // 4. Calculate total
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