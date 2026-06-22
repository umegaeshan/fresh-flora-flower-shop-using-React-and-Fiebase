import { useState, useEffect } from 'react';
import { collection, getDocs, deleteDoc, doc, addDoc, updateDoc } from 'firebase/firestore';
import { db, auth } from '../firebase/config';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [view, setView] = useState('manage'); // 'add' හෝ 'manage' ලෙස පාලනයට
  const [newItem, setNewItem] = useState({ name: '', quantity: 1, price: 0, image: '', details: '' });
  const navigate = useNavigate();
  const ADMIN_EMAIL = "admin@gmail.com";

  useEffect(() => {
    const checkAdmin = () => {
      const user = auth.currentUser;
      if (!user || user.email !== ADMIN_EMAIL) navigate('/');
    };
    const fetchOrders = async () => {
      const querySnapshot = await getDocs(collection(db, "orders"));
      setOrders(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    checkAdmin();
    fetchOrders();
  }, [navigate]);

  const handleAdd = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "orders"), newItem);
    alert("Item Added!");
    setView('manage');
    window.location.reload();
  };

  const handleEdit = async (id, field, value) => {
    await updateDoc(doc(db, "orders", id), { [field]: value });
    setOrders(orders.map(o => o.id === id ? { ...o, [field]: value } : o));
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard</h1>

      {/* Rectangle Buttons */}
      <div className="dashboard-nav">
        <button className="rect-btn" onClick={() => setView('add')}>Add New Item</button>
        <button className="rect-btn" onClick={() => setView('manage')}>Manage Inventory</button>
      </div>

      {view === 'add' ? (
        <form className="admin-form" onSubmit={handleAdd}>
          <input type="text" placeholder="Item Name" required onChange={(e) => setNewItem({...newItem, name: e.target.value})} />
          <input type="text" placeholder="Image URL" required onChange={(e) => setNewItem({...newItem, image: e.target.value})} />
          <input type="number" placeholder="Price" required onChange={(e) => setNewItem({...newItem, price: e.target.value})} />
          <input type="number" placeholder="Quantity" required onChange={(e) => setNewItem({...newItem, quantity: e.target.value})} />
          <textarea placeholder="Details" onChange={(e) => setNewItem({...newItem, details: e.target.value})} />
          <button type="submit" className="add-btn">Save Item</button>
        </form>
      ) : (
        <table className="admin-table">
          <thead>
            <tr><th>Name</th><th>Price</th><th>Qty</th><th>Action</th></tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td><input defaultValue={order.name} onChange={(e) => handleEdit(order.id, 'name', e.target.value)}/></td>
                <td><input type="number" defaultValue={order.price} onChange={(e) => handleEdit(order.id, 'price', e.target.value)}/></td>
                <td><input type="number" defaultValue={order.quantity} onChange={(e) => handleEdit(order.id, 'quantity', e.target.value)}/></td>
                <td><button className="delete-btn" onClick={() => deleteDoc(doc(db, "orders", order.id)).then(() => window.location.reload())}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
export default AdminDashboard;