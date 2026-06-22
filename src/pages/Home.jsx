// Link is needed for the "Order Now" button to go to the products page
import { Link } from 'react-router-dom';

// Import the CSS file for styling the Home Page
import './Home.css';

function Home() {
  // A temporary list of popular flowers (Later we will get this from Firebase)
  const popularFlowers = [
    { id: 1, name: "Red Roses", price: "Rs. 1500", image: "https://via.placeholder.com/200/FFCCCC/FF0000?text=Red+Roses" },
    { id: 2, name: "White Lilies", price: "Rs. 2000", image: "https://via.placeholder.com/200/F0F0F0/000000?text=White+Lilies" },
    { id: 3, name: "Yellow Sunflowers", price: "Rs. 1200", image: "https://via.placeholder.com/200/FFFFCC/FFA500?text=Sunflowers" },
  ];

  return (
    <div className="home-container">
      
      {/* 1. Hero Section - The main description of the site */}
      <section className="hero-section">
        <h1>Welcome to Fresh Flora</h1>
        <p>Fresh, beautiful flowers delivered right to your doorstep for any occasion.</p>
        
        {/* Order Now button goes to the /products page */}
        <Link to="/products">
          <button className="order-now-btn">Order Now</button>
        </Link>
      </section>

      {/* 2. Popular Flowers Section */}
      <section className="popular-section">
        <h2>Popular Flowers</h2>
        
        {/* Container to hold the flower cards */}
        <div className="flower-grid">
          {/* We use .map() to loop through the popularFlowers list and show each one */}
          {popularFlowers.map((flower) => (
            <div key={flower.id} className="flower-card">
              <img src={flower.image} alt={flower.name} />
              <h3>{flower.name}</h3>
              <p className="price">{flower.price}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;