import { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminInventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/products');
      setProducts(data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStock = async (productId, newStock) => {
    try {
      await api.put(`/admin/products/${productId}`, { stock: newStock });
      alert('✅ Stock updated successfully!');
      fetchProducts();
    } catch (error) {
      alert('❌ Failed to update stock');
    }
  };

  const filteredProducts = products.filter(product => {
    if (filter === 'outofstock') return product.stock === 0;
    if (filter === 'lowstock') return product.stock > 0 && product.stock <= 10;
    return true;
  });

  const outOfStock = products.filter(p => p.stock === 0).length;
  const lowStock = products.filter(p => p.stock > 0 && p.stock <= 10).length;
  const inStock = products.filter(p => p.stock > 10).length;

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center' }}>Loading...</div>;

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '700' }}>⚠️ Inventory Alerts</h2>
        <p style={{ margin: '0.5rem 0 0 0', color: '#666' }}>Monitor and manage stock levels</p>
      </div>

      {/* Alert Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, #ff4757 0%, #ff6b81 100%)',
          borderRadius: '20px', padding: '2rem', color: 'white',
          boxShadow: '0 8px 20px rgba(255, 71, 87, 0.3)'
        }}>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '3rem', fontWeight: '800' }}>{outOfStock}</p>
          <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600' }}>❌ Out of Stock</p>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #ffa502 0%, #ffc107 100%)',
          borderRadius: '20px', padding: '2rem', color: 'white',
          boxShadow: '0 8px 20px rgba(255, 165, 2, 0.3)'
        }}>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '3rem', fontWeight: '800' }}>{lowStock}</p>
          <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600' }}>⚠️ Low Stock</p>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #2ed573 0%, #7bed9f 100%)',
          borderRadius: '20px', padding: '2rem', color: 'white',
          boxShadow: '0 8px 20px rgba(46, 213, 115, 0.3)'
        }}>
          <p style={{ margin: '0 0 0.5rem 0', fontSize: '3rem', fontWeight: '800' }}>{inStock}</p>
          <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600' }}>✅ In Stock</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{
        background: 'white', borderRadius: '16px', padding: '1rem',
        marginBottom: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        display: 'flex', gap: '0.75rem'
      }}>
        {[
          { value: 'all', label: 'All Products', count: products.length },
          { value: 'outofstock', label: 'Out of Stock', count: outOfStock },
          { value: 'lowstock', label: 'Low Stock', count: lowStock }
        ].map(tab => (
          <button key={tab.value} onClick={() => setFilter(tab.value)} style={{
            flex: 1, padding: '0.875rem',
            backgroundColor: filter === tab.value ? '#667eea' : '#f5f7fa',
            color: filter === tab.value ? 'white' : '#333',
            border: 'none', borderRadius: '12px',
            cursor: 'pointer', fontWeight: '600',
            transition: 'all 0.3s ease'
          }}>
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Products Table */}
      <div style={{ background: 'white', borderRadius: '20px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e0e0e0' }}>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '700', color: '#333' }}>Product</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '700', color: '#333' }}>Category</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '700', color: '#333' }}>Current Stock</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '700', color: '#333' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '700', color: '#333' }}>Quick Update</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: '#666' }}>
                    No products found
                  </td>
                </tr>
              ) : (
                filteredProducts.map(product => (
                  <tr key={product._id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {product.images?.[0]?.url ? (
                          <img src={product.images[0].url} alt={product.name}
                            style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
                        ) : (
                          <div style={{ width: '50px', height: '50px', borderRadius: '8px', backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>📦</div>
                        )}
                        <span style={{ fontWeight: '600' }}>{product.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>{product.category}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ fontSize: '1.2rem', fontWeight: '700', color: product.stock === 0 ? '#ff4757' : product.stock <= 10 ? '#ffa502' : '#2ed573' }}>
                        {product.stock}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{
                        padding: '0.5rem 1rem',
                        backgroundColor: product.stock === 0 ? '#ffe0e0' : product.stock <= 10 ? '#fff9e6' : '#e8f5e9',
                        color: product.stock === 0 ? '#ff4757' : product.stock <= 10 ? '#ffa502' : '#2ed573',
                        borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700'
                      }}>
                        {product.stock === 0 ? '❌ Out of Stock' : product.stock <= 10 ? '⚠️ Low Stock' : '✅ In Stock'}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <input
                          type="number"
                          min="0"
                          defaultValue={product.stock}
                          id={`stock-${product._id}`}
                          style={{ width: '80px', padding: '0.5rem', border: '2px solid #e0e0e0', borderRadius: '8px', textAlign: 'center' }}
                        />
                        <button
                          onClick={() => {
                            const input = document.getElementById(`stock-${product._id}`);
                            updateStock(product._id, parseInt(input.value));
                          }}
                          style={{
                            padding: '0.5rem 1rem',
                            backgroundColor: '#f8f9ff',
                            border: '1px solid #667eea',
                            borderRadius: '8px',
                            color: '#667eea',
                            cursor: 'pointer',
                            fontWeight: '600',
                            fontSize: '0.9rem'
                          }}
                        >
                          Update
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminInventory;
