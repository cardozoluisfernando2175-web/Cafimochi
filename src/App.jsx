import { useState } from 'react';
import { products } from './data/products';
import ProductCard from './components/ProductCard';
import './App.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const categories = ['all', ...new Set(products.map(p => p.category))];

  return (
    <div className="App">
      <header>
        <h1>
          Cafetería Cafimochi
          <div>
            <img src="/images/cafimochi.svg" alt="cafecin" width="50rem"/>
          </div>
        </h1>
        <p>Productos artesanales con amor</p>
      </header>

      <div className="filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={selectedCategory === cat ? 'active' : ''}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat === 'all' ? 'Todos' : 
              cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <main>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="no-results">No hay productos en esta categoría.</p>
        )}
      <footer>© Todos los derechos reservados</footer>  
      </main>
    </div>
  );
}

export default App;
