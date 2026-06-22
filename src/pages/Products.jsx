// We import 'useState' to help us remember the selected category
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Products.css';

function Products() {
  // 1. All our flowers data (Later coming from Firebase)
  const allFlowers = [
    { id: 1, name: "Red Roses", category: "Roses", price: "Rs. 1500", image: "https://via.placeholder.com/200/FFCCCC/FF0000?text=Red+Roses" },
    { id: 2, name: "White Lilies", category: "Lilies", price: "Rs. 2000", image: "https://via.placeholder.com/200/F0F0F0/000000?text=White+Lilies" },
    { id: 3, name: "Yellow Sunflowers", category: "Sunflowers", price: "Rs. 1200", image: "https://via.placeholder.com/200/FFFFCC/FFA500?text=Sunflowers" },
    { id: 4, name: "Pink Roses", category: "Roses", price: "Rs. 1600", image: "https://via.placeholder.com/200/FFB6C1/FF1493?text=Pink+Roses" },
    { id: 5, name: "Purple Orchids", category: "Orchids", price: "Rs. 2500", image: "https://via.placeholder.com/200/E6E6FA/800080?text=Orchids" },
  ];

  // 2. State to keep track of what category the user clicked
  const [selectedCategory, setSelectedCategory] = useState("All");

  // 3. Logic to filter flowers based on the selected category
  const filteredFlowers = selectedCategory === "All" 
    ? allFlowers 
    : allFlowers.filter(flower => flower.category === selectedCategory);

  return (
    <div className="products-container">
      <h2>Our Collection</h2>

      {/* 4. Filtering Buttons */}
      <div className="filter-buttons">
        <button onClick={() => setSelectedCategory("All")} className={selectedCategory === "All" ? "active" : ""}>All</button>
        <button onClick={() => setSelectedCategory("Roses")} className={selectedCategory === "Roses" ? "active" : ""}>Roses</button>
        <button onClick={() => setSelectedCategory("Lilies")} className={selectedCategory === "Lilies" ? "active" : ""}>Lilies</button>
        <button onClick={() => setSelectedCategory("Sunflowers")} className={selectedCategory === "Sunflowers" ? "active" : ""}>Sunflowers</button>
        <button onClick={() => setSelectedCategory("Orchids")} className={selectedCategory === "Orchids" ? "active" : ""}>Orchids</button>
      </div>

      {/* 5. Showing the filtered flowers */}
      <div className="flower-grid">
        {filteredFlowers.map((flower) => (
          <div key={flower.id} className="flower-card">
            <img src={flower.image} alt={flower.name} />
            <h3>{flower.name}</h3>
            <p className="price">{flower.price}</p>
            {/* Button to go to the specific order page */}
            <Link to={`/order/${flower.id}`}>
              <button className="order-btn">Order This</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;