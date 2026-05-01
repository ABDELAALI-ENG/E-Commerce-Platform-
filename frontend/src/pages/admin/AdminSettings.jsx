import { useState } from 'react';

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    storeName: 'E-Commerce Platform',
    storeEmail: 'support@store.com',
    storePhone: '+1234567890',
    currency: 'USD',
    taxRate: '10',
    shippingCost: '5.99',
    freeShippingThreshold: '50',
    emailNotifications: true,
    orderUpdates: true,
    lowStockAlert: true,
    lowStockThreshold: '10'
  });

  const handleSave = () => {
    alert('✅ Settings saved successfully!');
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '700' }}>⚙️ Platform Settings</h2>
        <p style={{ margin: '0.5rem 0 0 0', color: '#666' }}>Configure your store settings</p>
      </div>

      <div style={{ display: 'grid', gap: '2rem' }}>
        {/* Store Information */}
        <div style={{ background: 'white', borderRadius: '20px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.3rem', fontWeight: '700' }}>🏪 Store Information</h3>
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Store Name</label>
              <input type="text" value={settings.storeName} onChange={(e) => setSettings({...settings, storeName: e.target.value})}
                style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Email</label>
                <input type="email" value={settings.storeEmail} onChange={(e) => setSettings({...settings, storeEmail: e.target.value})}
                  style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Phone</label>
                <input type="tel" value={settings.storePhone} onChange={(e) => setSettings({...settings, storePhone: e.target.value})}
                  style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Payment & Currency */}
        <div style={{ background: 'white', borderRadius: '20px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.3rem', fontWeight: '700' }}>💳 Payment & Currency</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Default Currency</label>
              <select value={settings.currency} onChange={(e) => setSettings({...settings, currency: e.target.value})}
                style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }}>
                <option value="USD">USD ($)</option>
                <option value="MAD">MAD (د.م.)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Tax Rate (%)</label>
              <input type="number" value={settings.taxRate} onChange={(e) => setSettings({...settings, taxRate: e.target.value})}
                style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }} />
            </div>
          </div>
        </div>

        {/* Shipping Settings */}
        <div style={{ background: 'white', borderRadius: '20px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.3rem', fontWeight: '700' }}>🚚 Shipping Settings</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Standard Shipping Cost ($)</label>
              <input type="number" step="0.01" value={settings.shippingCost} onChange={(e) => setSettings({...settings, shippingCost: e.target.value})}
                style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Free Shipping Threshold ($)</label>
              <input type="number" value={settings.freeShippingThreshold} onChange={(e) => setSettings({...settings, freeShippingThreshold: e.target.value})}
                style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px' }} />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div style={{ background: 'white', borderRadius: '20px', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.3rem', fontWeight: '700' }}>🔔 Notification Preferences</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive email alerts for important events' },
              { key: 'orderUpdates', label: 'Order Updates', desc: 'Get notified when orders change status' },
              { key: 'lowStockAlert', label: 'Low Stock Alerts', desc: 'Receive alerts when products are running low' }
            ].map(setting => (
              <div key={setting.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: '#f8f9ff', borderRadius: '12px' }}>
                <div>
                  <p style={{ margin: '0 0 0.25rem 0', fontWeight: '600' }}>{setting.label}</p>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>{setting.desc}</p>
                </div>
                <label style={{ position: 'relative', display: 'inline-block', width: '60px', height: '34px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={settings[setting.key]} onChange={(e) => setSettings({...settings, [setting.key]: e.target.checked})}
                    style={{ opacity: 0, width: 0, height: 0 }} />
                  <span style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: settings[setting.key] ? '#667eea' : '#ccc',
                    borderRadius: '34px', transition: 'all 0.3s'
                  }}>
                    <span style={{
                      position: 'absolute', height: '26px', width: '26px',
                      left: settings[setting.key] ? '26px' : '4px', bottom: '4px',
                      backgroundColor: 'white', borderRadius: '50%', transition: 'all 0.3s',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }} />
                  </span>
                </label>
              </div>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', backgroundColor: '#f8f9ff', borderRadius: '12px' }}>
              <div style={{ flex: 1 }}>
                <p style={{ margin: '0 0 0.25rem 0', fontWeight: '600' }}>Low Stock Threshold</p>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>Alert when stock falls below this number</p>
              </div>
              <input type="number" value={settings.lowStockThreshold} onChange={(e) => setSettings({...settings, lowStockThreshold: e.target.value})}
                style={{ width: '100px', padding: '0.75rem', border: '2px solid #e0e0e0', borderRadius: '12px', textAlign: 'center' }} />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button onClick={handleSave} style={{
          padding: '1.25rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white', border: 'none', borderRadius: '16px',
          fontSize: '1.2rem', fontWeight: '700', cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = 'none';
        }}
        >
          💾 Save All Settings
        </button>
      </div>
    </div>
  );
};

export default AdminSettings;
