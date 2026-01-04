import { useState } from 'react';

export default function ProductCard({ product }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="product-card">
        <img src={product.image} alt={product.name} />
        <h3>{product.name}</h3>
        <p className="price">${product.price.toFixed(2)}</p>
        
        <button 
            className="toggle-btn"
            onClick={() => setExpanded(!expanded)}
        >
            {expanded ? 'Ver menos' : 'Ver detalles'}
        </button>

        {expanded && (
            <div className="description">
            <p>{product.description}</p>
            </div>
        )}
        </div>
    );
}