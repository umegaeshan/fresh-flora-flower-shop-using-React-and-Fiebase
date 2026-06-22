// Import the CSS file for styling
import './Orders.css';

function Orders() {
  // 1. Temporary mock data for orders (Later we will fetch this from Firebase)
  const myOrders = [
    { id: 101, name: "Red Roses", price: 1500, quantity: 2 },
    { id: 102, name: "Yellow Sunflowers", price: 1200, quantity: 1 },
    { id: 103, name: "Purple Orchids", price: 2500, quantity: 3 }
  ];

  // 2. Calculate the grand total of all orders
  // reduce() is a tool to add up numbers in a list easily
  const grandTotal = myOrders.reduce((total, order) => {
    return total + (order.price * order.quantity);
  }, 0);

  return (
    <div className="orders-container">
      <h2>My Orders</h2>
      
      {/* 3. A table to show the orders clearly */}
      <div className="table-wrapper">
        <table className="orders-table">
          
          {/* Table Header */}
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Unit Price</th>
              <th>Quantity</th>
              <th>Total Price</th>
            </tr>
          </thead>
          
          {/* Table Body (Looping through orders) */}
          <tbody>
            {myOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.name}</td>
                <td>Rs. {order.price}</td>
                <td>{order.quantity}</td>
                {/* Calculate total for this specific row */}
                <td className="row-total">Rs. {order.price * order.quantity}</td>
              </tr>
            ))}
          </tbody>
          
        </table>
      </div>

      {/* 4. Grand Total Section */}
      <div className="grand-total-box">
        <h3>Grand Total: Rs. {grandTotal}</h3>
      </div>
      
    </div>
  );
}

export default Orders;