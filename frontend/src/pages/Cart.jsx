import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../store/cartStore';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCartStore();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(null);

  const subtotal = getCartTotal();
  const tax = subtotal * 0.1;
  const shippingCost = subtotal > 100 ? 0 : 10;
  const total = subtotal + tax + shippingCost - discount;

  const handleApplyCoupon = () => {
    // Simulate coupon validation
    if (couponCode.toUpperCase() === 'SAVE10') {
      setDiscount(subtotal * 0.1); // 10% discount
      alert('✅ Coupon applied! You saved 10%');
    } else if (couponCode.toUpperCase() === 'SAVE20') {
      setDiscount(subtotal * 0.2); // 20% discount
      alert('✅ Coupon applied! You saved 20%');
    } else {
      alert('❌ Invalid coupon code');
    }
  };

  const handleRemoveItem = (itemId) => {
    removeFromCart(itemId);
    setShowRemoveConfirm(null);
  };

  // Empty Cart State
  if (cartItems.length === 0) {
    return (
      <div style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          backgroundColor: 'white',
          borderRadius: '24px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
          maxWidth: '600px',
          animation: 'fadeInUp 0.6s ease-out'
        }}>
          <div style={{ fontSize: '6rem', marginBottom: '1.5rem' }}>🛒</div>
          <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '1rem', color: '#333' }}>
            Your cart is empty
          </h2>
          <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.6' }}>
            Looks like you haven't added anything to your cart yet.
            <br />
            Start shopping and find amazing products!
          </p>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '1rem 2.5rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              fontSize: '1.1rem',
              fontWeight: '700',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px) scale(1.05)';
              e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
            }}
          >
            Start Shopping 🛍️
          </button>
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2.5rem', fontWeight: '800' }}>
                🛒 Shopping Cart
              </h1>
              <p style={{ margin: 0, opacity: 0.9, fontSize: '1.1rem' }}>
                {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart
              </p>
            </div>
            <button
              onClick={() => {
                if (confirm('Are you sure you want to clear your cart?')) {
                  clearCart();
                }
              }}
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
                e.target.style.backgroundColor = 'rgba(255, 71, 87, 0.8)';
                e.target.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                e.target.style.transform = 'translateY(0)';
              }}
            >
              🗑️ Clear Cart
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          {/* Cart Items */}
          <div>
            {cartItems.map((item, index) => (
              <div
                key={item._id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '20px',
                  padding: '1.5rem',
                  marginBottom: '1.5rem',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease',
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.15)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                  {/* Product Image */}
                  <div style={{
                    width: '140px',
                    height: '140px',
                    backgroundColor: '#f8f9ff',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    flexShrink: 0,
                    position: 'relative'
                  }}>
                    {item.images?.[0]?.url ? (
                      <img
                        src={item.images[0].url}
                        alt={item.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                        onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                      />
                    ) : (
                      <div style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '4rem',
                        background: 'linear-gradient(135deg, #667eea20 0%, #764ba220 100%)'
                      }}>
                        📦
                      </div>
                    )}
                    
                    {/* Stock Badge */}
                    {item.stock <= 5 && item.stock > 0 && (
                      <div style={{
                        position: 'absolute',
                        top: '0.5rem',
                        left: '0.5rem',
                        padding: '0.3rem 0.6rem',
                        backgroundColor: '#ff4757',
                        color: 'white',
                        borderRadius: '20px',
                        fontSize: '0.7rem',
                        fontWeight: '700'
                      }}>
                        Only {item.stock} left
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem', fontWeight: '700', color: '#333' }}>
                      {item.name}
                    </h3>
                    <p style={{ margin: '0 0 1rem 0', color: '#666', fontSize: '0.95rem' }}>
                      Unit Price: <span style={{ fontWeight: '600', color: '#667eea' }}>${item.price.toFixed(2)}</span>
                    </p>

                    {/* Quantity Controls */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ fontWeight: '600', color: '#333' }}>Quantity:</span>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        border: '2px solid #e0e0e0',
                        borderRadius: '12px',
                        overflow: 'hidden'
                      }}>
                        <button
                          onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))}
                          disabled={item.quantity <= 1}
                          style={{
                            padding: '0.5rem 1rem',
                            backgroundColor: item.quantity <= 1 ? '#f5f5f5' : '#f8f9ff',
                            border: 'none',
                            cursor: item.quantity <= 1 ? 'not-allowed' : 'pointer',
                            fontSize: '1.2rem',
                            fontWeight: '700',
                            color: item.quantity <= 1 ? '#ccc' : '#667eea',
                            transition: 'all 0.3s'
                          }}
                        >
                          −
                        </button>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => {
                            const newQty = parseInt(e.target.value);
                            if (newQty >= 1) {
                              updateQuantity(item._id, newQty);
                            }
                          }}
                          style={{
                            width: '60px',
                            padding: '0.5rem',
                            border: 'none',
                            textAlign: 'center',
                            fontSize: '1rem',
                            fontWeight: '700',
                            outline: 'none'
                          }}
                        />
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          style={{
                            padding: '0.5rem 1rem',
                            backgroundColor: '#f8f9ff',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '1.2rem',
                            fontWeight: '700',
                            color: '#667eea',
                            transition: 'all 0.3s'
                          }}
                          onMouseEnter={(e) => e.target.style.backgroundColor = '#667eea'}
                          onMouseLeave={(e) => e.target.style.backgroundColor = '#f8f9ff'}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Price & Actions */}
                  <div style={{ textAlign: 'right', minWidth: '150px' }}>
                    <p style={{
                      margin: '0 0 1rem 0',
                      fontSize: '1.6rem',
                      fontWeight: '800',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    
                    {showRemoveConfirm === item._id ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: '#ff4757', fontWeight: '600' }}>
                          Remove this item?
                        </p>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button
                            onClick={() => handleRemoveItem(item._id)}
                            style={{
                              flex: 1,
                              padding: '0.5rem',
                              backgroundColor: '#ff4757',
                              color: 'white',
                              border: 'none',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              fontSize: '0.85rem',
                              fontWeight: '600'
                            }}
                          >
                            Yes
                          </button>
                          <button
                            onClick={() => setShowRemoveConfirm(null)}
                            style={{
                              flex: 1,
                              padding: '0.5rem',
                              backgroundColor: '#e0e0e0',
                              color: '#333',
                              border: 'none',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              fontSize: '0.85rem',
                              fontWeight: '600'
                            }}
                          >
                            No
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowRemoveConfirm(item._id)}
                        style={{
                          padding: '0.6rem 1.2rem',
                          backgroundColor: '#fff0f0',
                          color: '#ff4757',
                          border: '2px solid #ff4757',
                          borderRadius: '12px',
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          transition: 'all 0.3s ease',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          marginLeft: 'auto'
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
                        🗑️ Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <div style={{
              backgroundColor: 'white',
              borderRadius: '20px',
              padding: '2rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              position: 'sticky',
              top: '100px',
              animation: 'slideInRight 0.6s ease-out'
            }}>
              <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.5rem', fontWeight: '700' }}>
                📋 Order Summary
              </h2>

              {/* Coupon Code */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#333', fontSize: '0.95rem' }}>
                  🎟️ Have a coupon code?
                </label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    placeholder="Enter code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '0.75rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '12px',
                      fontSize: '0.95rem',
                      outline: 'none',
                      transition: 'all 0.3s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#667eea'}
                    onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                  />
                  <button
                    onClick={handleApplyCoupon}
                    style={{
                      padding: '0.75rem 1.25rem',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      fontWeight: '600',
                      fontSize: '0.95rem',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  >
                    Apply
                  </button>
                </div>
                <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.8rem', color: '#666' }}>
                  Try: SAVE10 or SAVE20
                </p>
              </div>

              {/* Price Breakdown */}
              <div style={{
                padding: '1.25rem',
                backgroundColor: '#f8f9ff',
                borderRadius: '12px',
                marginBottom: '1.5rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ color: '#666' }}>Subtotal ({cartItems.length} items)</span>
                  <span style={{ fontWeight: '600' }}>${subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ color: '#666' }}>Tax (10%)</span>
                  <span style={{ fontWeight: '600' }}>${tax.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: discount > 0 ? '0.75rem' : '0' }}>
                  <span style={{ color: '#666' }}>Shipping</span>
                  <span style={{ fontWeight: '600', color: shippingCost === 0 ? '#2ed573' : '#333' }}>
                    {shippingCost === 0 ? 'FREE ✨' : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ color: '#2ed573', fontWeight: '600' }}>Discount</span>
                    <span style={{ fontWeight: '700', color: '#2ed573' }}>-${discount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              {/* Total */}
              <div style={{
                borderTop: '2px solid #e0e0e0',
                paddingTop: '1rem',
                marginBottom: '1.5rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ fontSize: '1.3rem', fontWeight: '700', color: '#333' }}>Total</span>
                <span style={{
                  fontSize: '2rem',
                  fontWeight: '800',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  ${total.toFixed(2)}
                </span>
              </div>

              {/* Savings Message */}
              {subtotal > 100 && (
                <div style={{
                  padding: '0.75rem',
                  backgroundColor: '#e8f5e9',
                  borderRadius: '12px',
                  marginBottom: '1.5rem',
                  textAlign: 'center',
                  border: '1px solid #2ed573'
                }}>
                  <p style={{ margin: 0, color: '#2ed573', fontWeight: '600', fontSize: '0.9rem' }}>
                    🎉 You qualify for FREE shipping!
                  </p>
                </div>
              )}

              {subtotal < 100 && (
                <div style={{
                  padding: '0.75rem',
                  backgroundColor: '#fff9e6',
                  borderRadius: '12px',
                  marginBottom: '1.5rem',
                  textAlign: 'center',
                  border: '1px solid #ffa502'
                }}>
                  <p style={{ margin: 0, color: '#ffa502', fontWeight: '600', fontSize: '0.9rem' }}>
                    Add ${(100 - subtotal).toFixed(2)} more for FREE shipping!
                  </p>
                </div>
              )}

              {/* Checkout Button */}
              <button
                onClick={() => navigate('/checkout')}
                style={{
                  width: '100%',
                  padding: '1.25rem',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '1.2rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                }}
              >
                Proceed to Checkout 🔒
              </button>

              {/* Security Badge */}
              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                backgroundColor: '#f8f9ff',
                borderRadius: '12px',
                textAlign: 'center',
                border: '1px solid #e0e0e0'
              }}>
                <p style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem' }}>🔒</p>
                <p style={{ margin: 0, fontSize: '0.85rem', color: '#666', fontWeight: '600' }}>
                  Secure SSL Encryption
                </p>
                <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.75rem', color: '#999' }}>
                  Your payment information is safe
                </p>
              </div>

              {/* Continue Shopping */}
              <button
                onClick={() => navigate('/')}
                style={{
                  width: '100%',
                  marginTop: '1rem',
                  padding: '1rem',
                  backgroundColor: 'transparent',
                  color: '#667eea',
                  border: '2px solid #667eea',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#667eea';
                  e.target.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#667eea';
                }}
              >
                ← Continue Shopping
              </button>
            </div>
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
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Cart;
