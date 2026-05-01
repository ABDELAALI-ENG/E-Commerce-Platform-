import { useState, useEffect } from 'react';
import api from '../utils/api';
import AdminProducts from './admin/AdminProducts';
import AdminCustomers from './admin/AdminCustomers';
import AdminAnalytics from './admin/AdminAnalytics';
import AdminCategories from './admin/AdminCategories';
import AdminReviews from './admin/AdminReviews';
import AdminCoupons from './admin/AdminCoupons';
import AdminSettings from './admin/AdminSettings';
import AdminInventory from './admin/AdminInventory';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7days');
  const [adminSearchKeyword, setAdminSearchKeyword] = useState('');

  useEffect(() => {
    fetchData();
  }, [timeRange]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsRes, productsRes, usersRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/products'),
        api.get('/admin/users').catch(() => ({ data: [] }))
      ]);
      setStats(statsRes.data);
      setProducts(productsRes.data.products || []);
      setUsers(usersRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'products', label: 'Products', icon: '🛍️' },
    { id: 'customers', label: 'Customers', icon: '👥' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'categories', label: 'Categories', icon: '📂' },
    { id: 'reviews', label: 'Reviews', icon: '⭐' },
    { id: 'coupons', label: 'Coupons', icon: '🎫' },
    { id: 'inventory', label: 'Inventory', icon: '⚠️' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  if (loading) {
    return (
      <div style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid #f0f0f0',
            borderTopColor: '#667eea',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
            margin: '0 auto 1rem'
          }} />
          <p style={{ color: '#666', fontSize: '1.1rem' }}>Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '2rem 1rem'
    }}>
      <div className="container" style={{ maxWidth: '1600px' }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '24px',
          padding: '2.5rem',
          marginBottom: '2rem',
          color: 'white',
          boxShadow: '0 10px 40px rgba(102, 126, 234, 0.3)',
          animation: 'slideDown 0.6s ease-out'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2.5rem', fontWeight: '800' }}>
                🎯 Admin Dashboard
              </h1>
              <p style={{ margin: 0, opacity: 0.9, fontSize: '1.1rem' }}>
                Monitor and manage your e-commerce platform
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
              {/* Search Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (adminSearchKeyword.trim()) {
                    setActiveTab('products');
                    // The AdminProducts component will handle the search
                    window.dispatchEvent(new CustomEvent('adminSearch', { detail: adminSearchKeyword }));
                  }
                }}
                style={{ display: 'flex', gap: '0.5rem' }}
              >
                <input
                  type="text"
                  placeholder="🔍 Search products..."
                  value={adminSearchKeyword}
                  onChange={(e) => setAdminSearchKeyword(e.target.value)}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.3)',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    fontSize: '0.95rem',
                    fontWeight: '500',
                    outline: 'none',
                    minWidth: '200px',
                    backdropFilter: 'blur(10px)'
                  }}
                />
                <button
                  type="submit"
                  style={{
                    padding: '0.75rem 1.25rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '12px',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    backdropFilter: 'blur(10px)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  🔎
                </button>
              </form>
              
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                style={{
                  padding: '0.75rem 1.25rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.3)',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <option value="7days" style={{ color: '#333' }}>Last 7 Days</option>
                <option value="30days" style={{ color: '#333' }}>Last 30 Days</option>
                <option value="90days" style={{ color: '#333' }}>Last 90 Days</option>
              </select>
              <button
                onClick={fetchData}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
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
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                🔄 Refresh
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '1rem',
          marginBottom: '2rem',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          display: 'flex',
          gap: '0.75rem',
          flexWrap: 'wrap',
          animation: 'fadeIn 0.6s ease-out'
        }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '0.875rem 1.5rem',
                backgroundColor: activeTab === tab.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f5f7fa',
                background: activeTab === tab.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f5f7fa',
                color: activeTab === tab.id ? 'white' : '#333',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '0.95rem',
                fontWeight: activeTab === tab.id ? '700' : '600',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== tab.id) {
                  e.target.style.backgroundColor = '#e8ecf1';
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== tab.id) {
                  e.target.style.backgroundColor = '#f5f7fa';
                }
              }}
            >
              <span style={{ fontSize: '1.2rem' }}>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && stats && (
          <div>
            {/* Stats Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              {[
                { label: 'Total Revenue', value: `$${stats.totalRevenue?.toFixed(2) || '0.00'}`, icon: '💰', color: '#2ed573', change: '+12.5%' },
                { label: 'Total Orders', value: stats.totalOrders || 0, icon: '📦', color: '#667eea', change: '+8.3%' },
                { label: 'Total Products', value: stats.totalProducts || 0, icon: '🛍️', color: '#ffa502', change: '+5' },
                { label: 'Total Customers', value: stats.totalUsers || 0, icon: '👥', color: '#1e90ff', change: '+15' },
                { label: 'Low Stock Items', value: stats.lowStockProducts || 0, icon: '⚠️', color: '#ff4757', change: 'Action needed' },
                { label: 'Avg Order Value', value: `$${stats.avgOrderValue?.toFixed(2) || '0.00'}`, icon: '📊', color: '#a55eea', change: '+3.2%' }
              ].map((stat, index) => (
                <div
                  key={index}
                  style={{
                    background: 'white',
                    borderRadius: '20px',
                    padding: '2rem',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    transition: 'all 0.3s ease',
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                    position: 'relative',
                    overflow: 'hidden'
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
                    position: 'absolute',
                    top: '-20px',
                    right: '-20px',
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    background: `${stat.color}10`,
                  }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '16px',
                      background: `linear-gradient(135deg, ${stat.color}20 0%, ${stat.color}40 100%)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.8rem'
                    }}>
                      {stat.icon}
                    </div>
                    <span style={{
                      padding: '0.4rem 0.8rem',
                      backgroundColor: stat.change.includes('+') ? '#e8f5e9' : '#fff3cd',
                      color: stat.change.includes('+') ? '#2ed573' : '#ffa502',
                      borderRadius: '20px',
                      fontSize: '0.85rem',
                      fontWeight: '700'
                    }}>
                      {stat.change}
                    </span>
                  </div>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '2.2rem', fontWeight: '800', color: stat.color }}>
                    {stat.value}
                  </h3>
                  <p style={{ margin: 0, color: '#666', fontSize: '1rem', fontWeight: '600' }}>{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '2rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
            }}>
              <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.5rem', fontWeight: '700' }}>
                ⚡ Quick Insights
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{
                  padding: '1.25rem',
                  backgroundColor: '#e8f5e9',
                  borderRadius: '12px',
                  border: '1px solid #2ed573'
                }}>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#666', fontWeight: '600' }}>Best Selling Category</p>
                  <p style={{ margin: 0, fontSize: '1.3rem', fontWeight: '800', color: '#2ed573' }}>Electronics</p>
                </div>
                <div style={{
                  padding: '1.25rem',
                  backgroundColor: '#fff9e6',
                  borderRadius: '12px',
                  border: '1px solid #ffa502'
                }}>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#666', fontWeight: '600' }}>Pending Orders</p>
                  <p style={{ margin: 0, fontSize: '1.3rem', fontWeight: '800', color: '#ffa502' }}>
                    {stats.pendingOrders || 0}
                  </p>
                </div>
                <div style={{
                  padding: '1.25rem',
                  backgroundColor: '#f8f9ff',
                  borderRadius: '12px',
                  border: '1px solid #667eea'
                }}>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#666', fontWeight: '600' }}>Out of Stock</p>
                  <p style={{ margin: 0, fontSize: '1.3rem', fontWeight: '800', color: '#667eea' }}>
                    {products.filter(p => p.stock === 0).length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && <AdminProducts />}

        {/* Customers Tab */}
        {activeTab === 'customers' && <AdminCustomers />}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && <AdminAnalytics />}

        {/* Categories Tab */}
        {activeTab === 'categories' && <AdminCategories />}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && <AdminReviews />}

        {/* Coupons Tab */}
        {activeTab === 'coupons' && <AdminCoupons />}

        {/* Inventory Tab */}
        {activeTab === 'inventory' && <AdminInventory />}

        {/* Settings Tab */}
        {activeTab === 'settings' && <AdminSettings />}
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

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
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

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
