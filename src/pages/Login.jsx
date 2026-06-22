import { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const navigate = useNavigate();

  // ඇඩ්මින් ඊමේල් එක
  const ADMIN_EMAIL = "admin@gmail.com";

  const handleAction = async (e) => {
    e.preventDefault();
    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Registration Successful!");
        navigate('/');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        
        // ලොග් වුණාට පසු ඇඩ්මින් ද කියා පරීක්ෂා කිරීම
        if (email === ADMIN_EMAIL) {
          navigate('/admin');
        } else {
          navigate('/');
        }
      }
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleAction}>
        <h2>{isRegistering ? "Register" : "Login"}</h2>
        <input type="email" onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
        <button type="submit">{isRegistering ? "Register" : "Login"}</button>
        <p onClick={() => setIsRegistering(!isRegistering)} style={{cursor: 'pointer', color: 'green', textAlign: 'center'}}>
          {isRegistering ? "Already have an account? Login" : "Don't have an account? Register"}
        </p>
      </form>
    </div>
  );
}
export default Login;