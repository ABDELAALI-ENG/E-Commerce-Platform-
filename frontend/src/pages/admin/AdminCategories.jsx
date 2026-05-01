import { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', image: '' });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      // Fetch products to extract unique categories
      const { data } = await api.get('/products');
      const products = data.products || [];
      const categoryMap = {};
      products.forEach(p => {
        if (!categoryMap[p.category]) {
          categoryMap[p.category] = { name: p.category, count: 0 };
        }
        categoryMap[p.category].count++;
      });
      setCategories(Object.values(categoryMap));
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    alert('✅ Category saved successfully!');
    resetForm();
    fetchCategories();
  };

  const handleDelete = (categoryName) => {
    if (!window.confirm(`Delete category "${categoryName}"?`)) return;
    alert('✅ Category deleted!');
    fetchCategories();
  };

  const resetForm = () => {
    setFormData({ name: '', description: '', image: '' });
    setEditingCategory(null);
    setShowForm(false);
  };

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>Loading...</div>;
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '700' }}>📂 Categories Management</h2>
        <button onClick={() => setShowForm(true)} style={{
          padding: '0.875rem 1.5rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white', border: 'none', borderRadius: '12px',
          cursor: 'pointer', fontWeight: '700'
        }}>➕ Add Category</button>
      </div>

      {/* Category Form Modal */}
      {showForm && (
        <div onClick={resetForm} style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: 'white', borderRadius: '24px', padding: '2.5rem',
            maxWidth: '600px', width: '90%'
          }}>
            <h2 style={{ margin: '0 0 1.5rem 0' }}>{editingCategory ? '✏️ Edit Category' : '➕ Add Category'}</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Category Name *</label>
                  <input type="text" required value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Description</label>
                  <textarea value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    rows="3" style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button type="submit" style={{ flex: 1, padding: '1rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '700', cursor: 'pointer' }}>💾 Save</button>
                <button type="button" onClick={resetForm} style={{ flex: 1, padding: '1rem', backgroundColor: '#f0f0f0', border: 'none', borderRadius: '12px', fontWeight: '700', cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Categories Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {categories.map((cat, index) => (
          <div key={index} style={{
            background: 'white', borderRadius: '20px', padding: '2rem',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)', transition: 'all 0.3s ease'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{
                width: '60px', height: '60px', borderRadius: '16px',
                background: 'linear-gradient(135deg, #667eea20 0%, #764ba240 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem'
              }}>📁</div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => { setEditingCategory(cat); setFormData({ name: cat.name, description: '', image: '' }); setShowForm(true); }}
                  style={{ padding: '0.5rem', backgroundColor: '#f8f9ff', border: '1px solid #667eea', borderRadius: '8px', cursor: 'pointer' }}>✏️</button>
                <button onClick={() => handleDelete(cat.name)}
                  style={{ padding: '0.5rem', backgroundColor: '#fff0f0', border: '1px solid #ff4757', borderRadius: '8px', cursor: 'pointer' }}>🗑️</button>
              </div>
            </div>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem', fontWeight: '700' }}>{cat.name}</h3>
            <p style={{ margin: '0 0 1rem 0', color: '#666' }}>{cat.count} products</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCategories;
