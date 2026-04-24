import React, { useEffect, useState } from 'react';
import './pages.css';

const categories = [
  { key: 'all', name: 'All' },
  { key: 'men', name: 'Men' },
  { key: 'women', name: 'Women' }
];

function ProductListing() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load products. Please try again later.');
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((product) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'men') return product.category === "men's clothing";
    if (selectedCategory === 'women') return product.category === "women's clothing";
    return true;
  });

  return (
    <div className="page-container">
      <h1>Our Products</h1>
      
      <div className="products-page">
        <aside className="filters-sidebar">
          <h2>Filters</h2>
          <div className="filter-group">
            <h3>Category</h3>
            <div className="filter-options">
              {categories.map((category) => (
                <label key={category.key}>
                  <input
                    type="radio"
                    name="category"
                    value={category.key}
                    checked={selectedCategory === category.key}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  />
                  {category.name}
                </label>
              ))}
            </div>
          </div>
        </aside>

        <main className="products-section">
          {loading && <div className="loading-message">Loading products...</div>}
          {error && <div className="error-message">{error}</div>}
          {!loading && !error && (
            <div className="products-grid">
              {filteredProducts.slice(0, 20).map((product) => (
                <article className="product-card" key={product.id}>
                  <img className="product-image" src={product.image} alt={product.title} />
                  <div className="product-card-body">
                    <h3>{product.title}</h3>
                    <p className="product-category">{product.category}</p>
                    <p className="product-price">₹{product.price}</p>
                    <p className="product-description">{product.description.slice(0, 100)}...</p>
                    <p className="product-rating">Rating: {product.rating.rate} / 5 ({product.rating.count})</p>
                  </div>
                </article>
              ))}
            </div>
          )}
          {!loading && !error && filteredProducts.length === 0 && (
            <p>No products found for this category.</p>
          )}
        </main>
      </div>
    </div>
  );
}

export default ProductListing;
