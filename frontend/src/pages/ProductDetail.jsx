import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import useCartStore from '../store/cartStore';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '3rem' }}>
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>Product not found</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3rem',
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        {/* Product Image */}
        <div style={{
          backgroundColor: '#f0f0f0',
          borderRadius: '8px',
          overflow: 'hidden',
          minHeight: '400px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {product.images?.[0]?.url && !imageError ? (
            <img
              src={product.images[0].url}
              alt={product.images[0].alt || product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={() => setImageError(true)}
            />
          ) : (
            <span style={{ color: '#999', fontSize: '6rem' }}>📦</span>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 style={{
            fontSize: '2rem',
            marginBottom: '1rem',
            fontWeight: '700'
          }}>
            {product.name}
          </h1>

          <div style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: '#1a1a1a',
            marginBottom: '1.5rem'
          }}>
            ${product.price.toFixed(2)}
          </div>

          <div style={{
            marginBottom: '1.5rem',
            padding: '1rem',
            backgroundColor: '#f8f8f8',
            borderRadius: '8px'
          }}>
            <p style={{ fontSize: '1rem', lineHeight: '1.6', color: '#333' }}>
              {product.description}
            </p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ marginBottom: '0.5rem' }}>
              <strong>Category:</strong> {product.category}
            </p>
            <p style={{ marginBottom: '0.5rem' }}>
              <strong>Stock:</strong>{' '}
              <span style={{ color: product.stock > 0 ? '#2ed573' : '#ff4757' }}>
                {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
              </span>
            </p>
            {product.sku && (
              <p>
                <strong>SKU:</strong> {product.sku}
              </p>
            )}
          </div>

          {product.stock > 0 && (
            <>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
                  Quantity:
                </label>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  style={{
                    padding: '0.5rem',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    width: '100px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <button
                onClick={handleAddToCart}
                style={{
                  width: '100%',
                  padding: '1rem',
                  backgroundColor: '#1a1a1a',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#333'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#1a1a1a'}
              >
                Add to Cart
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
