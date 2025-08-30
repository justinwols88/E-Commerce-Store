import { useState } from 'react'
import ProductList from './components/ProductList'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [products] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      price: 99.99,
      description: "High-quality wireless headphones with noise cancellation",
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300"
    },
    {
      id: 2,
      name: "Running Shoes",
      price: 129.99,
      description: "Comfortable running shoes with extra cushioning",
      category: "Clothing",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300"
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 199.99,
      description: "Feature-rich smartwatch with health monitoring",
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300"
    },
    {
      id: 4,
      name: "Coffee Maker",
      price: 79.99,
      description: "Automatic coffee maker with programmable settings",
      category: "Home",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300"
    },
    {
      id: 5,
      name: "Backpack",
      price: 59.99,
      description: "Durable backpack with laptop compartment and multiple pockets",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300"
    },
    {
      id: 6,
      name: "Fitness Tracker",
      price: 49.99,
      description: "Water-resistant fitness tracker with heart rate monitor",
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=300"
    }
  ])

  // State for active category filter
  const [activeCategory, setActiveCategory] = useState('All')

  // Get unique categories from products
  const categories = ['All', ...new Set(products.map(product => product.category))]

  // Filter products based on active category
  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(product => product.category === activeCategory)

  return (
    <div className="app">
      <header className="app-header">
        <h1>E-Commerce Store</h1>
        <p>Find the best products at amazing prices</p>
      </header>
      
      {/* Category Filter */}
      <div className="category-filter">
        <h2>Filter by Category</h2>
        <div className="filter-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={activeCategory === category ? 'active' : ''}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      
      <main>
        <ProductList products={filteredProducts} />
      </main>
      <Footer />
    </div>
  )
}

export default App