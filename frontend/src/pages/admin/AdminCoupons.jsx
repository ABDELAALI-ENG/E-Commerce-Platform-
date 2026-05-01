import { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    code: '', discountType: 'percentage', discountValue: '', minOrder: '', expiryDate: '', isActive: true
  });

  useEffect(() => {
    fetchCoupons();
  }, []);

  const fetchCoupons = async () => {
    try {
      setLoading(true);
      // Mock coupons data
      setCoupons([
        { _id: '1', code: 'SAVE10', discountType: 'percentage', discountValue: 10, minOrder: 50, used: 25, isActive: true, expiryDate: '2024-12-31' },
        { _id: '2', code: 'WELCOME20', discountType: 'fixed', discountValue: 20, minOrder: 100, used: 15, isActive: true, expiryDate: '2024-11-30' }
      ]);
    } catch (error) {
      console.error('Error fetching coupons:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setCoupons([...coupons, { ...formData, _id: Date.now().toString(), used: 0 }]);
    alert('✅ Coupon created successfully!');
    resetForm();
  };

  const handleToggle = (couponId) => {
    setCoupons(coupons.map(c => c._id === couponId ? { ...c, isActive: !c.isActive } : c));
    alert('✅ Coupon status updated!');
  };

  const handleDelete = (couponId) => {
    if (!window.confirm('Delete this coupon?')) return;
    setCoupons(coupons.filter(c => c._id !== couponId));
    alert('✅ Coupon deleted!');
  };

  const resetForm = () => {
    setFormData({ code: '', discountType: 'percentage', discountValue: '', minOrder: '', expiryDate: '', isActive: true });
    setShowForm(false);
  };

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center' }}>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '700' }}>🎫 Coupons & Discounts</h2>
        <button onClick={() => setShowForm(true)} style={{
          padding: '0.875rem 1.5rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white', border: 'none', borderRadius: '12px', cursor: 'pointer', fontWeight: '700'
        }}>➕ Create Coupon</button>
      </div>

      {/* Coupon Form Modal */}
      {showForm && (
        <div onClick={resetForm} style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: 'white', borderRadius: '24px', padding: '2.5rem', maxWidth: '600px', width: '90%'
          }}>
            <h2 style={{ margin: '0 0 1.5rem 0' }}>➕ Create New Coupon</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Coupon Code *</label>
                  <input type="text" required value={formData.code} onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})}
                    style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }} placeholder="SUMMER2024" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Discount Type</label>
                    <select value={formData.discountType} onChange={(e) => setFormData({...formData, discountType: e.target.value})}
                      style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }}>
                      <option value="percentage">Percentage (%)</option>
                      <option value="fixed">Fixed Amount ($)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Discount Value *</label>
                    <input type="number" required min="0" value={formData.discountValue} onChange={(e) => setFormData({...formData, discountValue: e.target.value})}
                      style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Min Order Amount ($)</label>
                    <input type="number" min="0" value={formData.minOrder} onChange={(e) => setFormData({...formData, minOrder: e.target.value})}
                      style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Expiry Date</label>
                    <input type="date" value={formData.expiryDate} onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                      style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }} />
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button type="submit" style={{ flex: 1, padding: '1rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: '700', cursor: 'pointer' }}>💾 Create Coupon</button>
                <button type="button" onClick={resetForm} style={{ flex: 1, padding: '1rem', backgroundColor: '#f0f0f0', border: 'none', borderRadius: '12px', fontWeight: '700', cursor: 'pointer' }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Coupons Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {coupons.map(coupon => (
          <div key={coupon._id} style={{
            background: 'white', borderRadius: '20px', padding: '2rem',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            border: coupon.isActive ? '2px solid #e8f5e9' : '2px solid #f0f0f0',
            opacity: coupon.isActive ? 1 : 0.7
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem', fontWeight: '800', color: '#667eea' }}>{coupon.code}</h3>
                <span style={{
                  padding: '0.4rem 0.8rem',
                  backgroundColor: coupon.isActive ? '#e8f5e9' : '#f0f0f0',
                  color: coupon.isActive ? '#2ed573' : '#666',
                  borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700'
                }}>{coupon.isActive ? '✅ Active' : '❌ Inactive'}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => handleToggle(coupon._id)} style={{
                  padding: '0.5rem', backgroundColor: '#f8f9ff', border: '1px solid #667eea',
                  borderRadius: '8px', cursor: 'pointer'
                }}>{coupon.isActive ? '⏸️' : '▶️'}</button>
                <button onClick={() => handleDelete(coupon._id)} style={{
                  padding: '0.5rem', backgroundColor: '#fff0f0', border: '1px solid #ff4757',
                  borderRadius: '8px', cursor: 'pointer'
                }}>🗑️</button>
              </div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ margin: '0 0 0.5rem 0', fontSize: '2rem', fontWeight: '800', color: '#2ed573' }}>
                {coupon.discountType === 'percentage' ? `${coupon.discountValue}%` : `$${coupon.discountValue}`} OFF
              </p>
              {coupon.minOrder > 0 && <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>Min order: ${coupon.minOrder}</p>}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid #f0f0f0' }}>
              <div>
                <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.85rem', color: '#666' }}>Used</p>
                <p style={{ margin: 0, fontWeight: '700' }}>{coupon.used} times</p>
              </div>
              <div>
                <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.85rem', color: '#666' }}>Expires</p>
                <p style={{ margin: 0, fontWeight: '700' }}>{new Date(coupon.expiryDate).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCoupons;
