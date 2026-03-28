import React, { useState } from 'react';
import axios from 'axios';

type Product = {
  id: number;
  name: string;
 description: string;
  quantity: number;               
productCategory: string;

};
const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);

  const handleSearch = async () => {
    try {
    
         setProducts([]);
      const nlpResponse = await fetch('http://localhost:9092/product/searchProducts',{
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      if (!nlpResponse.ok) throw new Error('Failed to fetch products');
        const nlpData = await nlpResponse.json();
        setProducts(nlpData);
      
    } catch (error) {
      console.error('Error during search:', error);
      setProducts([]);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Product Search</h2>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: '0.5rem', width: '300px' }}
      />
      <button onClick={handleSearch} style={{ marginLeft: '1rem', padding: '0.5rem 1rem' }}>
        Search
      </button>

      <ul style={{ marginTop: '2rem' }}>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} - {product.description} (Category: {product.productCategory}, Quantity: {product.quantity})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchBar;
