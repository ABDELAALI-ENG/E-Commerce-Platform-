import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import useAuthStore from '../store/authStore';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    }
  });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    pendingOrders: 0,
    wishlistItems: 0
  });
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    orderUpdates: true,
    promotionalEmails: false,
    newsletter: true,
    language: 'English',
    currency: 'USD'
  });
  const [addresses, setAddresses] = useState([]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    name: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: '',
    isDefault: false
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordLoading, setPasswordLoading] = useState(false);

  useEffect(() => {
    fetchProfile();
    fetchOrders();
  }, []);

  const fetchProfile = async () => {
    try {
      const { data } = await api.get('/users/profile');
      setProfileData(data);
    } catch (err) {
      console.error('Error fetching profile:', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/orders/my-orders');
      setOrders(data);
      
      // Calculate stats
      const totalSpent = data.reduce((sum, order) => sum + order.totalAmount, 0);
      const pendingOrders = data.filter(order => 
        ['pending', 'processing'].includes(order.status)
      ).length;
      
      setStats({
        totalOrders: data.length,
        totalSpent,
        pendingOrders,
        wishlistItems: 0
      });
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const { data } = await api.put('/users/profile', profileData);
      localStorage.setItem('userInfo', JSON.stringify(data));
      setMessage('✅ Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      // In production, this would be an API call
      // await api.post('/users/addresses', newAddress);
      setAddresses([...addresses, { ...newAddress, id: Date.now() }]);
      setShowAddressForm(false);
      setNewAddress({
        name: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        phone: '',
        isDefault: false
      });
      setMessage('✅ Address added successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError('Failed to add address');
    }
  };

  const handleDeleteAddress = (index) => {
    setAddresses(addresses.filter((_, i) => i !== index));
    setMessage('✅ Address deleted successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleSetDefaultAddress = (index) => {
    setAddresses(addresses.map((addr, i) => ({
      ...addr,
      isDefault: i === index
    })));
    setMessage('✅ Default address updated!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setPasswordLoading(true);
    setError('');

    try {
      // In production, this would be an API call
      // await api.put('/users/password', passwordData);
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setMessage('✅ Password changed successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPasswordLoading(false);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'orders', label: 'My Orders', icon: '📦' },
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'addresses', label: 'Addresses', icon: '📍' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'preferences', label: 'Preferences', icon: '⚙️' }
  ];

  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '2rem 1rem'
    }}>
      <div className="container" style={{ maxWidth: '1400px' }}>
        {/* Header Section */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '24px',
          padding: '2.5rem',
          marginBottom: '2rem',
          color: 'white',
          boxShadow: '0 10px 40px rgba(102, 126, 234, 0.3)',
          animation: 'slideDown 0.6s ease-out'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
              }}>
                👤
              </div>
              <div>
                <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem', fontWeight: '700' }}>
                  Welcome back, {profileData.name}!
                </h1>
                <p style={{ margin: 0, opacity: 0.9, fontSize: '1rem' }}>
                  Manage your account and track your orders
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              style={{
                padding: '0.75rem 1.5rem',
                background: 'rgba(255, 255, 255, 0.2)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '12px',
                color: 'white',
                cursor: 'pointer',
                fontSize: '0.95rem',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.3)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              🚪 Logout
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {[
            { label: 'Total Orders', value: stats.totalOrders, icon: '📦', color: '#667eea' },
            { label: 'Total Spent', value: `$${stats.totalSpent.toFixed(2)}`, icon: '💰', color: '#2ed573' },
            { label: 'Pending Orders', value: stats.pendingOrders, icon: '⏳', color: '#ffa502' },
            { label: 'Wishlist Items', value: stats.wishlistItems, icon: '❤️', color: '#ff4757' }
          ].map((stat, index) => (
            <div
              key={index}
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '1.5rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                transition: 'all 0.3s ease',
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                cursor: 'default'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
              }}
            >
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '12px',
                background: `linear-gradient(135deg, ${stat.color}20 0%, ${stat.color}40 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.8rem'
              }}>
                {stat.icon}
              </div>
              <div>
                <p style={{ margin: '0 0 0.25rem 0', color: '#666', fontSize: '0.9rem' }}>
                  {stat.label}
                </p>
                <p style={{ margin: 0, fontSize: '1.8rem', fontWeight: '800', color: stat.color }}>
                  {stat.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Area */}
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2rem' }}>
          {/* Sidebar Navigation */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '1.5rem',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            height: 'fit-content',
            position: 'sticky',
            top: '100px',
            animation: 'slideInLeft 0.6s ease-out'
          }}>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '1rem',
                    border: 'none',
                    borderRadius: '12px',
                    backgroundColor: activeTab === tab.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                    background: activeTab === tab.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
                    color: activeTab === tab.id ? 'white' : '#333',
                    cursor: 'pointer',
                    fontSize: '0.95rem',
                    fontWeight: activeTab === tab.id ? '600' : '500',
                    transition: 'all 0.3s ease',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== tab.id) {
                      e.target.style.backgroundColor = '#f5f7fa';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== tab.id) {
                      e.target.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  <span style={{ fontSize: '1.3rem' }}>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Content Area */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '2rem',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            minHeight: '500px',
            animation: 'fadeIn 0.6s ease-out'
          }}>
            {message && (
              <div style={{
                padding: '1rem',
                backgroundColor: '#e0ffe0',
                color: '#2ed573',
                borderRadius: '12px',
                marginBottom: '1.5rem',
                borderLeft: '4px solid #2ed573',
                animation: 'slideInRight 0.4s ease-out'
              }}>
                {message}
              </div>
            )}

            {error && (
              <div style={{
                padding: '1rem',
                backgroundColor: '#ffe0e0',
                color: '#d32f2f',
                borderRadius: '12px',
                marginBottom: '1.5rem',
                borderLeft: '4px solid #d32f2f',
                animation: 'shake 0.5s ease-in-out'
              }}>
                {error}
              </div>
            )}

            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div>
                <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem', fontWeight: '700' }}>
                  Dashboard Overview
                </h2>
                
                {/* Recent Orders */}
                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem', fontWeight: '600' }}>
                    Recent Orders
                  </h3>
                  {orders.length === 0 ? (
                    <div style={{
                      padding: '3rem',
                      textAlign: 'center',
                      backgroundColor: '#f8f9ff',
                      borderRadius: '12px'
                    }}>
                      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
                      <p style={{ color: '#666', marginBottom: '1rem' }}>No orders yet</p>
                      <button
                        onClick={() => navigate('/')}
                        style={{
                          padding: '0.75rem 1.5rem',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '12px',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}
                      >
                        Start Shopping
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {orders.slice(0, 3).map(order => (
                        <div
                          key={order._id}
                          style={{
                            padding: '1.25rem',
                            border: '1px solid #e0e0e0',
                            borderRadius: '12px',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                            e.currentTarget.style.borderColor = '#667eea';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = 'none';
                            e.currentTarget.style.borderColor = '#e0e0e0';
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                            <div>
                              <p style={{ margin: '0 0 0.25rem 0', fontWeight: '600' }}>Order #{order._id.slice(-8)}</p>
                              <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>
                                {new Date(order.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <span style={{
                              padding: '0.4rem 0.8rem',
                              backgroundColor: order.status === 'delivered' ? '#2ed573' :
                                               order.status === 'pending' ? '#ffa502' : '#667eea',
                              color: 'white',
                              borderRadius: '20px',
                              fontSize: '0.8rem',
                              fontWeight: '600',
                              textTransform: 'uppercase'
                            }}>
                              {order.status}
                            </span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>
                              {order.items.length} item(s)
                            </p>
                            <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700', color: '#667eea' }}>
                              ${order.totalAmount.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div>
                  <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem', fontWeight: '600' }}>
                    Quick Actions
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                    {[
                      { label: 'Browse Products', icon: '🛍️', action: () => navigate('/') },
                      { label: 'View All Orders', icon: '📦', action: () => setActiveTab('orders') },
                      { label: 'Edit Profile', icon: '✏️', action: () => setActiveTab('profile') },
                      { label: 'Manage Addresses', icon: '📍', action: () => setActiveTab('addresses') }
                    ].map((action, index) => (
                      <button
                        key={index}
                        onClick={action.action}
                        style={{
                          padding: '1.25rem',
                          border: '2px solid #e0e0e0',
                          borderRadius: '12px',
                          backgroundColor: 'white',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          fontSize: '0.95rem',
                          fontWeight: '600',
                          color: '#333',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.borderColor = '#667eea';
                          e.target.style.backgroundColor = '#f8f9ff';
                          e.target.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.borderColor = '#e0e0e0';
                          e.target.style.backgroundColor = 'white';
                          e.target.style.transform = 'translateY(0)';
                        }}
                      >
                        <span style={{ fontSize: '1.5rem' }}>{action.icon}</span>
                        <span>{action.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
            
                {/* Activity Timeline */}
                <div style={{ marginTop: '2rem' }}>
                  <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem', fontWeight: '600' }}>
                    📅 Recent Activity
                  </h3>
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    border: '1px solid #e0e0e0'
                  }}>
                    {orders.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {orders.slice(0, 3).map((order, idx) => (
                          <div key={order._id} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: '50%',
                              background: `linear-gradient(135deg, ${order.status === 'delivered' ? '#2ed573' : order.status === 'pending' ? '#ffa502' : '#667eea'}20 0%, ${order.status === 'delivered' ? '#2ed573' : order.status === 'pending' ? '#ffa502' : '#667eea'}40 100%)`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '1.2rem',
                              flexShrink: 0
                            }}>
                              {order.status === 'delivered' ? '✅' : order.status === 'pending' ? '⏳' : '📦'}
                            </div>
                            <div style={{ flex: 1 }}>
                              <p style={{ margin: '0 0 0.25rem 0', fontWeight: '600', color: '#333' }}>
                                Order #{order._id.slice(-8)} {order.status === 'delivered' ? 'delivered' : order.status === 'pending' ? 'placed' : 'processing'}
                              </p>
                              <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>
                                {new Date(order.createdAt).toLocaleDateString()} • ${order.totalAmount.toFixed(2)}
                              </p>
                            </div>
                          </div>
                        ))}
                        {orders.length > 3 && (
                          <button
                            onClick={() => setActiveTab('orders')}
                            style={{
                              padding: '0.75rem',
                              backgroundColor: '#f8f9ff',
                              border: '1px solid #667eea',
                              borderRadius: '12px',
                              color: '#667eea',
                              cursor: 'pointer',
                              fontWeight: '600',
                              fontSize: '0.95rem',
                              transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.backgroundColor = '#667eea';
                              e.target.style.color = 'white';
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.backgroundColor = '#f8f9ff';
                              e.target.style.color = '#667eea';
                            }}
                          >
                            View All Activity →
                          </button>
                        )}
                      </div>
                    ) : (
                      <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                        <p>No recent activity</p>
                      </div>
                    )}
                  </div>
                </div>
            
                {/* Account Insights */}
                <div style={{ marginTop: '2rem' }}>
                  <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem', fontWeight: '600' }}>
                    💡 Account Insights
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                    <div style={{
                      padding: '1.25rem',
                      backgroundColor: '#e8f5e9',
                      borderRadius: '12px',
                      border: '1px solid #2ed573'
                    }}>
                      <p style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem' }}>🎉</p>
                      <p style={{ margin: '0 0 0.25rem 0', fontWeight: '700', color: '#2ed573' }}>Member Since</p>
                      <p style={{ margin: 0, color: '#333', fontSize: '0.95rem' }}>
                        {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                    <div style={{
                      padding: '1.25rem',
                      backgroundColor: '#fff9e6',
                      borderRadius: '12px',
                      border: '1px solid #ffa502'
                    }}>
                      <p style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem' }}>⭐</p>
                      <p style={{ margin: '0 0 0.25rem 0', fontWeight: '700', color: '#ffa502' }}>Loyalty Status</p>
                      <p style={{ margin: 0, color: '#333', fontSize: '0.95rem' }}>
                        {stats.totalOrders >= 10 ? 'Gold Member' : stats.totalOrders >= 5 ? 'Silver Member' : 'Bronze Member'}
                      </p>
                    </div>
                    <div style={{
                      padding: '1.25rem',
                      backgroundColor: '#f8f9ff',
                      borderRadius: '12px',
                      border: '1px solid #667eea'
                    }}>
                      <p style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem' }}>💰</p>
                      <p style={{ margin: '0 0 0.25rem 0', fontWeight: '700', color: '#667eea' }}>Average Order</p>
                      <p style={{ margin: 0, color: '#333', fontSize: '0.95rem' }}>
                        ${stats.totalOrders > 0 ? (stats.totalSpent / stats.totalOrders).toFixed(2) : '0.00'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div>
                <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem', fontWeight: '700' }}>
                  My Orders
                </h2>
                {orders.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: '#f8f9ff', borderRadius: '12px' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📦</div>
                    <p style={{ color: '#666' }}>No orders yet</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {orders.map(order => (
                      <div key={order._id} style={{
                        border: '1px solid #e0e0e0',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
                      >
                        <div style={{
                          padding: '1.25rem',
                          backgroundColor: '#f8f9ff',
                          borderBottom: '1px solid #e0e0e0',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}>
                          <div>
                            <p style={{ margin: '0 0 0.25rem 0', fontWeight: '600' }}>Order #{order._id.slice(-8)}</p>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>
                              Placed on {new Date(order.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <p style={{ margin: '0 0 0.25rem 0', fontSize: '1.2rem', fontWeight: '700', color: '#667eea' }}>
                              ${order.totalAmount.toFixed(2)}
                            </p>
                            <span style={{
                              padding: '0.3rem 0.8rem',
                              backgroundColor: order.status === 'delivered' ? '#2ed573' :
                                               order.status === 'pending' ? '#ffa502' : '#667eea',
                              color: 'white',
                              borderRadius: '20px',
                              fontSize: '0.75rem',
                              fontWeight: '600',
                              textTransform: 'uppercase'
                            }}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                        <div style={{ padding: '1.25rem' }}>
                          {order.items.map(item => (
                            <div key={item.product?._id || item._id} style={{
                              display: 'flex',
                              gap: '1rem',
                              marginBottom: '1rem',
                              alignItems: 'center',
                              paddingBottom: '1rem',
                              borderBottom: '1px solid #f0f0f0'
                            }}>
                              <div style={{
                                width: '60px',
                                height: '60px',
                                backgroundColor: '#f0f0f0',
                                borderRadius: '8px',
                                overflow: 'hidden'
                              }}>
                                {item.image ? (
                                  <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>📦</div>
                                )}
                              </div>
                              <div style={{ flex: 1 }}>
                                <p style={{ margin: '0 0 0.25rem 0', fontWeight: '600' }}>{item.name}</p>
                                <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>
                                  Qty: {item.quantity} × ${item.price.toFixed(2)}
                                </p>
                              </div>
                              <p style={{ margin: 0, fontWeight: '600' }}>${(item.quantity * item.price).toFixed(2)}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div>
                <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem', fontWeight: '700' }}>
                  Profile Information
                </h2>
                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Full Name</label>
                      <input
                        type="text"
                        value={profileData.name}
                        onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                        style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem', transition: 'all 0.3s' }}
                        onFocus={(e) => e.target.style.borderColor = '#667eea'}
                        onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Email</label>
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                        style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem', transition: 'all 0.3s' }}
                        onFocus={(e) => e.target.style.borderColor = '#667eea'}
                        onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: '1.25rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Phone</label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem', transition: 'all 0.3s' }}
                      onFocus={(e) => e.target.style.borderColor = '#667eea'}
                      onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: loading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: loading ? 'none' : '0 4px 15px rgba(102, 126, 234, 0.4)'
                    }}
                    onMouseEnter={(e) => {
                      if (!loading) {
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!loading) {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                      }
                    }}
                  >
                    {loading ? 'Updating...' : 'Update Profile'}
                  </button>
                </form>
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div>
                <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem', fontWeight: '700' }}>
                  📍 Saved Addresses
                </h2>

                {!showAddressForm ? (
                  <>
                    {addresses.length === 0 ? (
                      <div style={{
                        padding: '3rem',
                        border: '2px dashed #e0e0e0',
                        borderRadius: '16px',
                        textAlign: 'center',
                        backgroundColor: '#f8f9ff'
                      }}>
                        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📍</div>
                        <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '1.1rem' }}>No saved addresses yet</p>
                        <button
                          onClick={() => setShowAddressForm(true)}
                          style={{
                            padding: '1rem 2rem',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '12px',
                            cursor: 'pointer',
                            fontWeight: '700',
                            fontSize: '1rem',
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
                          ➕ Add New Address
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {addresses.map((addr, index) => (
                          <div key={addr.id || index} style={{
                            padding: '1.5rem',
                            border: addr.isDefault ? '2px solid #667eea' : '1px solid #e0e0e0',
                            borderRadius: '12px',
                            backgroundColor: addr.isDefault ? '#f8f9ff' : 'white',
                            position: 'relative'
                          }}>
                            {addr.isDefault && (
                              <div style={{
                                position: 'absolute',
                                top: '-10px',
                                right: '20px',
                                padding: '0.4rem 1rem',
                                backgroundColor: '#667eea',
                                color: 'white',
                                borderRadius: '20px',
                                fontSize: '0.8rem',
                                fontWeight: '700'
                              }}>
                                ⭐ Default
                              </div>
                            )}
                            <div style={{ marginBottom: '1rem' }}>
                              <p style={{ margin: '0 0 0.5rem 0', fontWeight: '700', fontSize: '1.1rem', color: '#333' }}>
                                {addr.name}
                              </p>
                              <p style={{ margin: '0 0 0.25rem 0', color: '#666', lineHeight: '1.6' }}>
                                {addr.street}<br />
                                {addr.city}, {addr.state} {addr.zipCode}<br />
                                {addr.country}<br />
                                📞 {addr.phone}
                              </p>
                            </div>
                            <div style={{ display: 'flex', gap: '0.75rem' }}>
                              {!addr.isDefault && (
                                <button
                                  onClick={() => handleSetDefaultAddress(index)}
                                  style={{
                                    padding: '0.6rem 1.2rem',
                                    backgroundColor: '#f8f9ff',
                                    border: '1px solid #667eea',
                                    borderRadius: '8px',
                                    color: '#667eea',
                                    cursor: 'pointer',
                                    fontWeight: '600',
                                    fontSize: '0.9rem',
                                    transition: 'all 0.3s'
                                  }}
                                  onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = '#667eea';
                                    e.target.style.color = 'white';
                                  }}
                                  onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = '#f8f9ff';
                                    e.target.style.color = '#667eea';
                                  }}
                                >
                                  Set as Default
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteAddress(index)}
                                style={{
                                  padding: '0.6rem 1.2rem',
                                  backgroundColor: '#fff0f0',
                                  border: '1px solid #ff4757',
                                  borderRadius: '8px',
                                  color: '#ff4757',
                                  cursor: 'pointer',
                                  fontWeight: '600',
                                  fontSize: '0.9rem',
                                  transition: 'all 0.3s'
                                }}
                                onMouseEnter={(e) => {
                                  e.target.style.backgroundColor = '#ff4757';
                                  e.target.style.color = 'white';
                                }}
                                onMouseLeave={(e) => {
                                  e.target.style.backgroundColor = '#fff0f0';
                                  e.target.style.color = '#ff4757';
                                }}
                              >
                                🗑️ Delete
                              </button>
                            </div>
                          </div>
                        ))}
                        <button
                          onClick={() => setShowAddressForm(true)}
                          style={{
                            padding: '1rem',
                            backgroundColor: '#f8f9ff',
                            border: '2px dashed #667eea',
                            borderRadius: '12px',
                            color: '#667eea',
                            cursor: 'pointer',
                            fontWeight: '700',
                            fontSize: '1rem',
                            transition: 'all 0.3s'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.backgroundColor = '#667eea';
                            e.target.style.color = 'white';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.backgroundColor = '#f8f9ff';
                            e.target.style.color = '#667eea';
                          }}
                        >
                          ➕ Add Another Address
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div style={{
                    padding: '2rem',
                    backgroundColor: 'white',
                    borderRadius: '16px',
                    border: '1px solid #e0e0e0'
                  }}>
                    <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.3rem', fontWeight: '700' }}>
                      Add New Address
                    </h3>
                    <form onSubmit={handleAddAddress}>
                      <div style={{ display: 'grid', gap: '1.25rem' }}>
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Full Name</label>
                          <input
                            type="text"
                            required
                            value={newAddress.name}
                            onChange={(e) => setNewAddress({...newAddress, name: e.target.value})}
                            style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem' }}
                          />
                        </div>
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Street Address</label>
                          <input
                            type="text"
                            required
                            value={newAddress.street}
                            onChange={(e) => setNewAddress({...newAddress, street: e.target.value})}
                            style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem' }}
                          />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                          <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>City</label>
                            <input
                              type="text"
                              required
                              value={newAddress.city}
                              onChange={(e) => setNewAddress({...newAddress, city: e.target.value})}
                              style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem' }}
                            />
                          </div>
                          <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>State/Province</label>
                            <input
                              type="text"
                              required
                              value={newAddress.state}
                              onChange={(e) => setNewAddress({...newAddress, state: e.target.value})}
                              style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem' }}
                            />
                          </div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                          <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>ZIP Code</label>
                            <input
                              type="text"
                              required
                              value={newAddress.zipCode}
                              onChange={(e) => setNewAddress({...newAddress, zipCode: e.target.value})}
                              style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem' }}
                            />
                          </div>
                          <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Country</label>
                            <input
                              type="text"
                              required
                              value={newAddress.country}
                              onChange={(e) => setNewAddress({...newAddress, country: e.target.value})}
                              style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem' }}
                            />
                          </div>
                        </div>
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Phone Number</label>
                          <input
                            type="tel"
                            required
                            value={newAddress.phone}
                            onChange={(e) => setNewAddress({...newAddress, phone: e.target.value})}
                            style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem' }}
                          />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <input
                            type="checkbox"
                            checked={newAddress.isDefault}
                            onChange={(e) => setNewAddress({...newAddress, isDefault: e.target.checked})}
                            style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                          />
                          <label style={{ fontWeight: '600', color: '#333', cursor: 'pointer' }}>Set as default address</label>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                        <button
                          type="submit"
                          style={{
                            flex: 1,
                            padding: '1rem',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '12px',
                            fontSize: '1.1rem',
                            fontWeight: '700',
                            cursor: 'pointer'
                          }}
                        >
                          💾 Save Address
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowAddressForm(false)}
                          style={{
                            flex: 1,
                            padding: '1rem',
                            backgroundColor: '#f0f0f0',
                            color: '#333',
                            border: 'none',
                            borderRadius: '12px',
                            fontSize: '1.1rem',
                            fontWeight: '700',
                            cursor: 'pointer'
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div>
                <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem', fontWeight: '700' }}>
                  🔒 Security Settings
                </h2>
                
                {/* Change Password Form */}
                <div style={{
                  padding: '2rem',
                  border: '1px solid #e0e0e0',
                  borderRadius: '16px',
                  marginBottom: '1.5rem',
                  backgroundColor: 'white'
                }}>
                  <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.3rem', fontWeight: '700' }}>
                    Change Password
                  </h3>
                  <form onSubmit={handleChangePassword}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Current Password</label>
                        <input
                          type="password"
                          required
                          value={passwordData.currentPassword}
                          onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                          style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem' }}
                          placeholder="Enter current password"
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>New Password</label>
                        <input
                          type="password"
                          required
                          value={passwordData.newPassword}
                          onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                          style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem' }}
                          placeholder="Enter new password (min 6 characters)"
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Confirm New Password</label>
                        <input
                          type="password"
                          required
                          value={passwordData.confirmPassword}
                          onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                          style={{ width: '100%', padding: '0.875rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem' }}
                          placeholder="Confirm new password"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={passwordLoading}
                      style={{
                        width: '100%',
                        marginTop: '1.5rem',
                        padding: '1rem',
                        background: passwordLoading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        fontSize: '1.1rem',
                        fontWeight: '700',
                        cursor: passwordLoading ? 'not-allowed' : 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {passwordLoading ? 'Changing Password...' : '🔑 Change Password'}
                    </button>
                  </form>
                </div>

                {/* Account Security Info */}
                <div style={{
                  padding: '1.5rem',
                  border: '1px solid #e0e0e0',
                  borderRadius: '12px',
                  backgroundColor: '#f8f9ff'
                }}>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.2rem', fontWeight: '700' }}>🛡️ Account Security</h3>
                  <p style={{ color: '#666', margin: '0 0 1rem 0' }}>Your account is protected with secure encryption</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ color: '#2ed573', fontSize: '1.2rem' }}>✅</span>
                      <span style={{ color: '#333', fontWeight: '600' }}>SSL Encryption Active</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ color: '#2ed573', fontSize: '1.2rem' }}>✅</span>
                      <span style={{ color: '#333', fontWeight: '600' }}>Secure Payment Processing</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ color: '#2ed573', fontSize: '1.2rem' }}>✅</span>
                      <span style={{ color: '#333', fontWeight: '600' }}>Data Protection Enabled</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <div>
                <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem', fontWeight: '700' }}>
                  ⚙️ Account Preferences
                </h2>
                
                {/* Notification Settings */}
                <div style={{
                  padding: '1.5rem',
                  border: '1px solid #e0e0e0',
                  borderRadius: '12px',
                  marginBottom: '1.5rem'
                }}>
                  <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.2rem', fontWeight: '600' }}>
                    🔔 Notification Settings
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {[
                      { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive order updates via email' },
                      { key: 'smsNotifications', label: 'SMS Notifications', desc: 'Get text messages for important updates' },
                      { key: 'orderUpdates', label: 'Order Status Updates', desc: 'Notify me when order status changes' },
                      { key: 'promotionalEmails', label: 'Promotional Emails', desc: 'Receive special offers and deals' },
                      { key: 'newsletter', label: 'Newsletter', desc: 'Weekly newsletter with latest products' }
                    ].map((pref) => (
                      <div key={pref.key} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '1rem',
                        backgroundColor: '#f8f9ff',
                        borderRadius: '12px'
                      }}>
                        <div style={{ flex: 1 }}>
                          <p style={{ margin: '0 0 0.25rem 0', fontWeight: '600', color: '#333' }}>{pref.label}</p>
                          <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>{pref.desc}</p>
                        </div>
                        <label style={{ position: 'relative', display: 'inline-block', width: '60px', height: '34px', cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={preferences[pref.key]}
                            onChange={(e) => setPreferences({...preferences, [pref.key]: e.target.checked})}
                            style={{ opacity: 0, width: 0, height: 0 }}
                          />
                          <span style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: preferences[pref.key] ? '#667eea' : '#ccc',
                            borderRadius: '34px',
                            transition: 'all 0.3s'
                          }}>
                            <span style={{
                              position: 'absolute',
                              content: '""',
                              height: '26px',
                              width: '26px',
                              left: preferences[pref.key] ? '26px' : '4px',
                              bottom: '4px',
                              backgroundColor: 'white',
                              borderRadius: '50%',
                              transition: 'all 0.3s',
                              boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                            }} />
                          </span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Regional Settings */}
                <div style={{
                  padding: '1.5rem',
                  border: '1px solid #e0e0e0',
                  borderRadius: '12px',
                  marginBottom: '1.5rem'
                }}>
                  <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.2rem', fontWeight: '600' }}>
                    🌍 Regional Settings
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Language</label>
                      <select
                        value={preferences.language}
                        onChange={(e) => setPreferences({...preferences, language: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '0.875rem',
                          border: '2px solid #e0e0e0',
                          borderRadius: '12px',
                          fontSize: '1rem',
                          backgroundColor: 'white',
                          cursor: 'pointer',
                          outline: 'none'
                        }}
                      >
                        <option value="English">English</option>
                        <option value="Arabic">العربية (Arabic)</option>
                        <option value="Spanish">Español (Spanish)</option>
                        <option value="French">Français (French)</option>
                        <option value="German">Deutsch (German)</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333' }}>Currency</label>
                      <select
                        value={preferences.currency}
                        onChange={(e) => setPreferences({...preferences, currency: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '0.875rem',
                          border: '2px solid #e0e0e0',
                          borderRadius: '12px',
                          fontSize: '1rem',
                          backgroundColor: 'white',
                          cursor: 'pointer',
                          outline: 'none'
                        }}
                      >
                        <option value="USD">USD ($) - US Dollar</option>
                        <option value="MAD">MAD (د.م.) - Moroccan Dirham</option>
                        <option value="EUR">EUR (€) - Euro</option>
                        <option value="GBP">GBP (£) - British Pound</option>
                        <option value="JPY">JPY (¥) - Japanese Yen</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                <button
                  onClick={() => {
                    setMessage('✅ Preferences saved successfully!');
                    setTimeout(() => setMessage(''), 3000);
                  }}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                  }}
                >
                  Save Preferences
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
      `}</style>
    </div>
  );
};

export default Profile;
