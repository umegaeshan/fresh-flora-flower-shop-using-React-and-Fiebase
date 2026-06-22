import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { auth } from '../firebase/config';

function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Firebase එකෙන් User ඉන්නවද කියලා හරියටම බලනවා
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return <div>Loading...</div>; // Firebase එකෙන් User කවුද කියලා හොයනකම් මේක පෙන්නනවා

  if (!user) {
    return <Navigate to="/login" />; // ලොග් වෙලා නැත්තම් Login පිටුවට යවන්න
  }
  return children; // ලොග් වෙලා නම් Dashboard එක පෙන්වන්න
}
export default ProtectedRoute;