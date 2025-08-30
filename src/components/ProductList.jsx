// components/ProductList.jsx
import ProductItem from './ProductItem'
import './ProductList.css'

function ProductList({ products }) {
  return (
    <div className="product-list">
      <h2>Our Products</h2>
      <div className="products-container">
        {products.map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default ProductList