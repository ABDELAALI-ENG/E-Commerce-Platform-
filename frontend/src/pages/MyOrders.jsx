import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const MyOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get('/orders/my-orders');
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter orders by status
  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === filterStatus);

  // Calculate stats
  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    shipped: orders.filter(o => o.status === 'shipped').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    totalSpent: orders.reduce((sum, order) => sum + order.totalAmount, 0)
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#ffa502',
      processing: '#667eea',
      shipped: '#1e90ff',
      delivered: '#2ed573',
      cancelled: '#ff4757'
    };
    return colors[status] || '#666';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: '⏳',
      processing: '📦',
      shipped: '🚚',
      delivered: '✅',
      cancelled: '❌'
    };
    return icons[status] || '📋';
  };

  const getPaymentMethodIcon = (method) => {
    const icons = {
      stripe: '💳',
      paypal: '🅿️',
      cod: '💵'
    };
    return icons[method] || '💰';
  };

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
          <p style={{ color: '#666', fontSize: '1.1rem' }}>Loading your orders...</p>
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
      <div className="container" style={{ maxWidth: '1400px' }}>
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
          <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2.5rem', fontWeight: '800' }}>
            📦 My Orders
          </h1>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '1.1rem' }}>
            Track and manage all your purchases
          </p>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {[
            { label: 'Total Orders', value: stats.total, icon: '📊', color: '#667eea' },
            { label: 'Total Spent', value: `$${stats.totalSpent.toFixed(2)}`, icon: '💰', color: '#2ed573' },
            { label: 'Pending', value: stats.pending, icon: '⏳', color: '#ffa502' },
            { label: 'Delivered', value: stats.delivered, icon: '✅', color: '#2ed573' }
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
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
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

        {/* Filter Tabs */}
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
          {[
            { value: 'all', label: 'All Orders', count: stats.total },
            { value: 'pending', label: 'Pending', count: stats.pending },
            { value: 'processing', label: 'Processing', count: stats.processing },
            { value: 'shipped', label: 'Shipped', count: stats.shipped },
            { value: 'delivered', label: 'Delivered', count: stats.delivered }
          ].map(filter => (
            <button
              key={filter.value}
              onClick={() => setFilterStatus(filter.value)}
              style={{
                padding: '0.75rem 1.25rem',
                backgroundColor: filterStatus === filter.value ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f5f7fa',
                background: filterStatus === filter.value ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f5f7fa',
                color: filterStatus === filter.value ? 'white' : '#333',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '0.95rem',
                fontWeight: filterStatus === filter.value ? '700' : '600',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => {
                if (filterStatus !== filter.value) {
                  e.target.style.backgroundColor = '#e8ecf1';
                }
              }}
              onMouseLeave={(e) => {
                if (filterStatus !== filter.value) {
                  e.target.style.backgroundColor = '#f5f7fa';
                }
              }}
            >
              {filter.label}
              <span style={{
                padding: '0.2rem 0.6rem',
                backgroundColor: filterStatus === filter.value ? 'rgba(255,255,255,0.3)' : '#667eea',
                color: filterStatus === filter.value ? 'white' : 'white',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: '700'
              }}>
                {filter.count}
              </span>
            </button>
          ))}
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            backgroundColor: 'white',
            borderRadius: '24px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
          }}>
            <div style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>📦</div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '0.5rem', color: '#333' }}>
              No orders found
            </h3>
            <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
              {filterStatus === 'all' 
                ? "You haven't placed any orders yet"
                : `No ${filterStatus} orders`
              }
            </p>
            <button
              onClick={() => navigate('/')}
              style={{
                padding: '1rem 2rem',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '1.1rem',
                fontWeight: '700',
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
              Start Shopping 🛍️
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {filteredOrders.map((order, index) => (
              <div
                key={order._id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease',
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
                }}
              >
                {/* Order Header */}
                <div
                  onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                  style={{
                    padding: '1.5rem',
                    backgroundColor: expandedOrder === order._id ? '#f8f9ff' : 'white',
                    borderBottom: expandedOrder === order._id ? '1px solid #e0e0e0' : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 1 }}>
                      <div style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '12px',
                        background: `linear-gradient(135deg, ${getStatusColor(order.status)}20 0%, ${getStatusColor(order.status)}40 100%)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.5rem'
                      }}>
                        {getStatusIcon(order.status)}
                      </div>
                      <div>
                        <p style={{ margin: '0 0 0.25rem 0', fontWeight: '700', fontSize: '1.1rem', color: '#333' }}>
                          Order #{order._id.slice(-8).toUpperCase()}
                        </p>
                        <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>
                          📅 {new Date(order.createdAt).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </p>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.85rem', color: '#666' }}>
                          {getPaymentMethodIcon(order.paymentMethod)} {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod === 'paypal' ? 'PayPal' : 'Card'}
                        </p>
                        <p style={{ margin: 0, fontSize: '1.4rem', fontWeight: '800', color: '#667eea' }}>
                          ${order.totalAmount.toFixed(2)}
                        </p>
                      </div>
                      <span style={{
                        padding: '0.6rem 1.2rem',
                        backgroundColor: getStatusColor(order.status),
                        color: 'white',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        minWidth: '120px',
                        textAlign: 'center'
                      }}>
                        {getStatusIcon(order.status)} {order.status}
                      </span>
                      <div style={{
                        fontSize: '1.5rem',
                        transform: expandedOrder === order._id ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease'
                      }}>
                        ▼
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Details (Expandable) */}
                {expandedOrder === order._id && (
                  <div style={{
                    padding: '1.5rem',
                    backgroundColor: '#f8f9ff',
                    animation: 'slideDown 0.3s ease-out'
                  }}>
                    {/* Shipping Address */}
                    <div style={{
                      marginBottom: '1.5rem',
                      padding: '1.25rem',
                      backgroundColor: 'white',
                      borderRadius: '12px',
                      border: '1px solid #e0e0e0'
                    }}>
                      <h4 style={{ margin: '0 0 0.75rem 0', fontSize: '1rem', fontWeight: '700', color: '#333' }}>
                        📍 Shipping Address
                      </h4>
                      <p style={{ margin: 0, color: '#666', lineHeight: '1.6' }}>
                        {order.shippingAddress.street}<br />
                        {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}<br />
                        {order.shippingAddress.country}
                      </p>
                    </div>

                    {/* Order Items */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h4 style={{ margin: '0 0 1rem 0', fontSize: '1rem', fontWeight: '700', color: '#333' }}>
                        🛍️ Order Items ({order.items.length})
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {order.items.map(item => (
                          <div
                            key={item.product?._id || item._id}
                            style={{
                              display: 'flex',
                              gap: '1rem',
                              padding: '1rem',
                              backgroundColor: 'white',
                              borderRadius: '12px',
                              border: '1px solid #e0e0e0',
                              alignItems: 'center'
                            }}
                          >
                            <div style={{
                              width: '80px',
                              height: '80px',
                              backgroundColor: '#f0f0f0',
                              borderRadius: '12px',
                              overflow: 'hidden',
                              flexShrink: 0
                            }}>
                              {item.image ? (
                                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                              ) : (
                                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>📦</div>
                              )}
                            </div>
                            <div style={{ flex: 1 }}>
                              <p style={{ margin: '0 0 0.25rem 0', fontWeight: '600', fontSize: '1rem', color: '#333' }}>{item.name}</p>
                              <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>
                                Quantity: {item.quantity} × ${item.price.toFixed(2)}
                              </p>
                            </div>
                            <p style={{ margin: 0, fontSize: '1.2rem', fontWeight: '700', color: '#667eea' }}>
                              ${(item.quantity * item.price).toFixed(2)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Summary */}
                    <div style={{
                      padding: '1.25rem',
                      backgroundColor: 'white',
                      borderRadius: '12px',
                      border: '1px solid #e0e0e0'
                    }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: '#666' }}>Subtotal</span>
                          <span style={{ fontWeight: '600' }}>${order.subtotal?.toFixed(2) || '0.00'}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: '#666' }}>Tax</span>
                          <span style={{ fontWeight: '600' }}>${order.tax?.toFixed(2) || '0.00'}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: '#666' }}>Shipping</span>
                          <span style={{ fontWeight: '600', color: order.shippingCost === 0 ? '#2ed573' : '#333' }}>
                            {order.shippingCost === 0 ? 'FREE' : `$${order.shippingCost?.toFixed(2) || '0.00'}`}
                          </span>
                        </div>
                        <div style={{
                          borderTop: '2px solid #e0e0e0',
                          paddingTop: '0.75rem',
                          marginTop: '0.5rem',
                          display: 'flex',
                          justifyContent: 'space-between'
                        }}>
                          <span style={{ fontSize: '1.2rem', fontWeight: '700', color: '#333' }}>Total</span>
                          <span style={{ fontSize: '1.4rem', fontWeight: '800', color: '#667eea' }}>
                            ${order.totalAmount.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Payment Status */}
                    <div style={{
                      marginTop: '1.5rem',
                      padding: '1rem',
                      backgroundColor: order.isPaid ? '#e8f5e9' : '#fff3cd',
                      borderRadius: '12px',
                      border: `1px solid ${order.isPaid ? '#2ed573' : '#ffa502'}`,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem'
                    }}>
                      <span style={{ fontSize: '1.5rem' }}>{order.isPaid ? '✅' : '⏳'}</span>
                      <div>
                        <p style={{ margin: '0 0 0.25rem 0', fontWeight: '600', color: '#333' }}>
                          Payment Status: {order.isPaid ? 'Paid' : 'Pending Payment'}
                        </p>
                        {order.isPaid && order.paidAt && (
                          <p style={{ margin: 0, fontSize: '0.85rem', color: '#666' }}>
                            Paid on {new Date(order.paidAt).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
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

export default MyOrders;
