import { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminCustomers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [userOrders, setUserOrders] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      // Try to fetch users, fallback to empty array if endpoint doesn't exist
      const { data } = await api.get('/admin/users').catch(() => ({ data: [] }));
      setUsers(data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserOrders = async (userId) => {
    try {
      const { data } = await api.get(`/admin/users/${userId}/orders`).catch(() => ({ data: [] }));
      setUserOrders(data || []);
    } catch (error) {
      console.error('Error fetching user orders:', error);
      setUserOrders([]);
    }
  };

  const handleViewUser = async (user) => {
    setSelectedUser(user);
    await fetchUserOrders(user._id);
    setShowUserModal(true);
  };

  const filteredUsers = users.filter(user => 
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '700' }}>👥 Customer Management</h2>
        <p style={{ margin: '0.5rem 0 0 0', color: '#666' }}>Manage and monitor customer accounts</p>
      </div>

      {/* Search */}
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '1.5rem',
        marginBottom: '2rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
      }}>
        <input
          type="text"
          placeholder="🔍 Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '0.875rem 1.25rem',
            border: '2px solid #e0e0e0',
            borderRadius: '12px',
            fontSize: '1rem',
            outline: 'none'
          }}
        />
      </div>

      {/* Users Table */}
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '2rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
      }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e0e0e0' }}>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '700', color: '#333' }}>Customer</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '700', color: '#333' }}>Email</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '700', color: '#333' }}>Role</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '700', color: '#333' }}>Joined</th>
                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '700', color: '#333' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: '#666' }}>
                    <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>👥</p>
                    <p>No customers found</p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map(user => (
                  <tr key={user._id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{
                          width: '45px',
                          height: '45px',
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontWeight: '700',
                          fontSize: '1.2rem'
                        }}>
                          {user.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <span style={{ fontWeight: '600' }}>{user.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem', color: '#666' }}>{user.email}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{
                        padding: '0.4rem 0.8rem',
                        backgroundColor: user.role === 'admin' ? '#667eea' : '#f0f0f0',
                        color: user.role === 'admin' ? 'white' : '#333',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: '700'
                      }}>
                        {user.role || 'user'}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', color: '#666' }}>
                      {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <button
                        onClick={() => handleViewUser(user)}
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
                        👁️ View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Detail Modal */}
      {showUserModal && selectedUser && (
        <div
          onClick={() => setShowUserModal(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            backdropFilter: 'blur(5px)'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              borderRadius: '24px',
              padding: '2.5rem',
              maxWidth: '800px',
              width: '90%',
              maxHeight: '80vh',
              overflow: 'auto',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
              animation: 'slideUp 0.3s ease-out'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '700' }}>👤 Customer Profile</h2>
              <button
                onClick={() => setShowUserModal(false)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#f0f0f0',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                  fontWeight: '700'
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {/* User Info */}
              <div style={{
                padding: '1.5rem',
                backgroundColor: '#f8f9ff',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: '700',
                  fontSize: '2.5rem'
                }}>
                  {selectedUser.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem', fontWeight: '700' }}>{selectedUser.name}</h3>
                  <p style={{ margin: '0 0 0.25rem 0', color: '#666' }}>{selectedUser.email}</p>
                  <span style={{
                    padding: '0.4rem 0.8rem',
                    backgroundColor: selectedUser.role === 'admin' ? '#667eea' : '#f0f0f0',
                    color: selectedUser.role === 'admin' ? 'white' : '#333',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    fontWeight: '700'
                  }}>
                    {selectedUser.role || 'user'}
                  </span>
                </div>
              </div>

              {/* Account Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div style={{
                  padding: '1.25rem',
                  backgroundColor: '#e8f5e9',
                  borderRadius: '12px',
                  textAlign: 'center'
                }}>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '2rem', fontWeight: '800', color: '#2ed573' }}>
                    {userOrders.length}
                  </p>
                  <p style={{ margin: 0, color: '#666', fontWeight: '600' }}>Total Orders</p>
                </div>
                <div style={{
                  padding: '1.25rem',
                  backgroundColor: '#fff9e6',
                  borderRadius: '12px',
                  textAlign: 'center'
                }}>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '2rem', fontWeight: '800', color: '#ffa502' }}>
                    ${userOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0).toFixed(2)}
                  </p>
                  <p style={{ margin: 0, color: '#666', fontWeight: '600' }}>Total Spent</p>
                </div>
                <div style={{
                  padding: '1.25rem',
                  backgroundColor: '#f8f9ff',
                  borderRadius: '12px',
                  textAlign: 'center'
                }}>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '2rem', fontWeight: '800', color: '#667eea' }}>
                    {new Date(selectedUser.createdAt || Date.now()).toLocaleDateString()}
                  </p>
                  <p style={{ margin: 0, color: '#666', fontWeight: '600' }}>Member Since</p>
                </div>
              </div>

              {/* Order History */}
              <div>
                <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.3rem', fontWeight: '700' }}>📦 Order History</h3>
                {userOrders.length === 0 ? (
                  <div style={{
                    padding: '2rem',
                    backgroundColor: '#f8f9ff',
                    borderRadius: '12px',
                    textAlign: 'center',
                    color: '#666'
                  }}>
                    No orders yet
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {userOrders.map(order => (
                      <div key={order._id} style={{
                        padding: '1.25rem',
                        border: '1px solid #e0e0e0',
                        borderRadius: '12px'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <span style={{ fontWeight: '700' }}>Order #{order._id.slice(-8)}</span>
                          <span style={{
                            padding: '0.4rem 0.8rem',
                            backgroundColor: order.status === 'delivered' ? '#e8f5e9' :
                                             order.status === 'pending' ? '#fff9e6' : '#f8f9ff',
                            color: order.status === 'delivered' ? '#2ed573' :
                                   order.status === 'pending' ? '#ffa502' : '#667eea',
                            borderRadius: '20px',
                            fontSize: '0.85rem',
                            fontWeight: '700'
                          }}>
                            {order.status}
                          </span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#666' }}>
                          <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                          <span style={{ fontWeight: '700', color: '#667eea' }}>${order.totalAmount.toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AdminCustomers;
