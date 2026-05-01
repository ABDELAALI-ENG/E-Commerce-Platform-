import { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminAnalytics = () => {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7days');

  useEffect(() => {
    fetchData();
  }, [timeRange]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsRes, ordersRes, productsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/orders'),
        api.get('/products')
      ]);
      setStats(statsRes.data);
      setOrders(ordersRes.data);
      setProducts(productsRes.data.products || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
        <div style={{
          width: '50px',
          height: '50px',
          border: '4px solid #f0f0f0',
          borderTopColor: '#667eea',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite'
        }} />
      </div>
    );
  }

  // Calculate analytics
  const totalRevenue = stats?.totalRevenue || 0;
  const totalOrders = orders.length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const totalProducts = products.length;
  
  // Category breakdown
  const categoryStats = {};
  products.forEach(product => {
    if (!categoryStats[product.category]) {
      categoryStats[product.category] = { count: 0, revenue: 0 };
    }
    categoryStats[product.category].count++;
  });

  // Order status breakdown
  const statusBreakdown = {
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '700' }}>📈 Analytics & Reports</h2>
          <p style={{ margin: '0.5rem 0 0 0', color: '#666' }}>Comprehensive business insights</p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          style={{
            padding: '0.75rem 1.25rem',
            border: '2px solid #e0e0e0',
            borderRadius: '12px',
            fontSize: '1rem',
            backgroundColor: 'white',
            cursor: 'pointer',
            outline: 'none'
          }}
        >
          <option value="7days">Last 7 Days</option>
          <option value="30days">Last 30 Days</option>
          <option value="90days">Last 90 Days</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {[
          { label: 'Total Revenue', value: `$${totalRevenue.toFixed(2)}`, icon: '💰', color: '#2ed573' },
          { label: 'Total Orders', value: totalOrders, icon: '📦', color: '#667eea' },
          { label: 'Avg Order Value', value: `$${avgOrderValue.toFixed(2)}`, icon: '📊', color: '#ffa502' },
          { label: 'Total Products', value: totalProducts, icon: '🛍️', color: '#a55eea' }
        ].map((metric, index) => (
          <div key={index} style={{
            background: 'white',
            borderRadius: '20px',
            padding: '2rem',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{metric.icon}</div>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '2.2rem', fontWeight: '800', color: metric.color }}>
              {metric.value}
            </h3>
            <p style={{ margin: 0, color: '#666', fontWeight: '600' }}>{metric.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        {/* Order Status Distribution */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '2rem',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
        }}>
          <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.3rem', fontWeight: '700' }}>📊 Order Status Distribution</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {Object.entries(statusBreakdown).map(([status, count]) => {
              const percentage = totalOrders > 0 ? (count / totalOrders) * 100 : 0;
              const colors = {
                pending: '#ffa502',
                processing: '#667eea',
                shipped: '#1e90ff',
                delivered: '#2ed573',
                cancelled: '#ff4757'
              };
              return (
                <div key={status}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>{status}</span>
                    <span style={{ color: '#666' }}>{count} ({percentage.toFixed(1)}%)</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: '#f0f0f0', borderRadius: '10px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${percentage}%`,
                      backgroundColor: colors[status],
                      borderRadius: '10px',
                      transition: 'width 0.6s ease-out'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Performance */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '2rem',
          boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
        }}>
          <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.3rem', fontWeight: '700' }}>🏆 Category Performance</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {Object.entries(categoryStats).map(([category, data]) => {
              const percentage = totalProducts > 0 ? (data.count / totalProducts) * 100 : 0;
              return (
                <div key={category}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '600' }}>{category}</span>
                    <span style={{ color: '#666' }}>{data.count} products ({percentage.toFixed(1)}%)</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: '#f0f0f0', borderRadius: '10px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${percentage}%`,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: '10px',
                      transition: 'width 0.6s ease-out'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Export Section */}
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '2rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        textAlign: 'center'
      }}>
        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.3rem', fontWeight: '700' }}>📥 Export Reports</h3>
        <p style={{ color: '#666', marginBottom: '1.5rem' }}>Download comprehensive reports for analysis</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{
            padding: '1rem 2rem',
            backgroundColor: '#f8f9ff',
            border: '2px solid #667eea',
            borderRadius: '12px',
            color: '#667eea',
            cursor: 'pointer',
            fontWeight: '700',
            fontSize: '1rem',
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
            📄 Export as PDF
          </button>
          <button style={{
            padding: '1rem 2rem',
            backgroundColor: '#e8f5e9',
            border: '2px solid #2ed573',
            borderRadius: '12px',
            color: '#2ed573',
            cursor: 'pointer',
            fontWeight: '700',
            fontSize: '1rem',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#2ed573';
            e.target.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#e8f5e9';
            e.target.style.color = '#2ed573';
          }}
          >
            📊 Export as CSV
          </button>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AdminAnalytics;
