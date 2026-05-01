import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import api from '../utils/api';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_your_key');

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('card'); // card, paypal, cod
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: ''
  });

  const subtotal = getCartTotal();
  const tax = subtotal * 0.1;
  const shippingCost = subtotal > 100 ? 0 : 10;
  const totalAmount = subtotal + tax + shippingCost;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setLoading(true);
    setError('');

    try {
      let paymentResult;

      // Handle different payment methods
      if (selectedPayment === 'card') {
        if (!stripe || !elements) {
          setError('Stripe not initialized');
          setLoading(false);
          return;
        }

        // Create payment intent for card
        const { data: { clientSecret, orderDetails } } = await api.post('/orders/payment-intent', {
          items: cartItems.map(item => ({
            product: item._id,
            quantity: item.quantity
          }))
        });

        // Confirm card payment
        const result = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: elements.getElement(CardElement),
            billing_details: {
              name: user.name,
              email: user.email
            }
          }
        });

        if (result.error) {
          setError(result.error.message);
          setLoading(false);
          return;
        }

        paymentResult = {
          id: result.paymentIntent.id,
          status: result.paymentIntent.status,
          update_time: new Date().toISOString(),
          email_address: user.email
        };

        // Create order with card payment
        await api.post('/orders', {
          items: cartItems.map(item => ({
            product: item._id,
            quantity: item.quantity
          })),
          shippingAddress,
          paymentMethod: 'stripe',
          paymentResult,
          ...orderDetails
        });
      } else if (selectedPayment === 'paypal') {
        // Simulate PayPal payment (in production, integrate PayPal SDK)
        paymentResult = {
          id: `PAYPAL-${Date.now()}`,
          status: 'COMPLETED',
          update_time: new Date().toISOString(),
          email_address: user.email
        };

        const subtotal = getCartTotal();
        const tax = subtotal * 0.1;
        const shippingCost = subtotal > 100 ? 0 : 10;
        const totalAmount = subtotal + tax + shippingCost;

        await api.post('/orders', {
          items: cartItems.map(item => ({
            product: item._id,
            quantity: item.quantity
          })),
          shippingAddress,
          paymentMethod: 'paypal',
          paymentResult,
          subtotal,
          tax,
          shippingCost,
          totalAmount
        });
      } else if (selectedPayment === 'cod') {
        // Cash on Delivery - no payment processing needed
        const subtotal = getCartTotal();
        const tax = subtotal * 0.1;
        const shippingCost = subtotal > 100 ? 0 : 10;
        const totalAmount = subtotal + tax + shippingCost;

        await api.post('/orders', {
          items: cartItems.map(item => ({
            product: item._id,
            quantity: item.quantity
          })),
          shippingAddress,
          paymentMethod: 'cod',
          paymentResult: {
            id: `COD-${Date.now()}`,
            status: 'PENDING',
            update_time: new Date().toISOString()
          },
          subtotal,
          tax,
          shippingCost,
          totalAmount
        });
      }

      clearCart();
      navigate('/my-orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
      <div>
        {/* Shipping Information */}
        <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '16px', marginBottom: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem', fontWeight: '700' }}>📍 Shipping Information</h2>
          
          <div style={{ display: 'grid', gap: '1rem' }}>
            <input
              type="text"
              placeholder="Street Address"
              value={shippingAddress.street}
              onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})}
              required
              style={{ width: '100%', padding: '1rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem', transition: 'all 0.3s' }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <input
                type="text"
                placeholder="City"
                value={shippingAddress.city}
                onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                required
                style={{ padding: '1rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem', transition: 'all 0.3s' }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
              />
              <input
                type="text"
                placeholder="State"
                value={shippingAddress.state}
                onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})}
                required
                style={{ padding: '1rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem', transition: 'all 0.3s' }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <input
                type="text"
                placeholder="ZIP Code"
                value={shippingAddress.zipCode}
                onChange={(e) => setShippingAddress({...shippingAddress, zipCode: e.target.value})}
                required
                style={{ padding: '1rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem', transition: 'all 0.3s' }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
              />
              <input
                type="text"
                placeholder="Country"
                value={shippingAddress.country}
                onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})}
                required
                style={{ padding: '1rem', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '1rem', transition: 'all 0.3s' }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
              />
            </div>
          </div>
        </div>

        {/* Payment Method Selection */}
        <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem', fontWeight: '700' }}>💳 Payment Method</h2>
          
          <div style={{ display: 'grid', gap: '1rem', marginBottom: '2rem' }}>
            {/* Credit/Debit Card */}
            <div
              onClick={() => setSelectedPayment('card')}
              style={{
                padding: '1.5rem',
                border: selectedPayment === 'card' ? '2px solid #667eea' : '2px solid #e0e0e0',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backgroundColor: selectedPayment === 'card' ? '#f8f9ff' : 'white'
              }}
              onMouseEnter={(e) => {
                if (selectedPayment !== 'card') {
                  e.currentTarget.style.borderColor = '#667eea';
                  e.currentTarget.style.backgroundColor = '#f8f9ff';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedPayment !== 'card') {
                  e.currentTarget.style.borderColor = '#e0e0e0';
                  e.currentTarget.style.backgroundColor = 'white';
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  border: selectedPayment === 'card' ? '6px solid #667eea' : '2px solid #ddd',
                  transition: 'all 0.3s ease'
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>💳</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>Credit / Debit Card</span>
                  </div>
                  <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>Pay securely with Visa, Mastercard, or American Express</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', fontSize: '1.5rem' }}>
                  <span>💙</span><span>❤️</span><span>💚</span>
                </div>
              </div>
            </div>

            {/* PayPal */}
            <div
              onClick={() => setSelectedPayment('paypal')}
              style={{
                padding: '1.5rem',
                border: selectedPayment === 'paypal' ? '2px solid #667eea' : '2px solid #e0e0e0',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backgroundColor: selectedPayment === 'paypal' ? '#f8f9ff' : 'white'
              }}
              onMouseEnter={(e) => {
                if (selectedPayment !== 'paypal') {
                  e.currentTarget.style.borderColor = '#667eea';
                  e.currentTarget.style.backgroundColor = '#f8f9ff';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedPayment !== 'paypal') {
                  e.currentTarget.style.borderColor = '#e0e0e0';
                  e.currentTarget.style.backgroundColor = 'white';
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  border: selectedPayment === 'paypal' ? '6px solid #667eea' : '2px solid #ddd',
                  transition: 'all 0.3s ease'
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>🅿️</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>PayPal</span>
                  </div>
                  <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>Fast and secure payment with your PayPal account</p>
                </div>
              </div>
            </div>

            {/* Cash on Delivery */}
            <div
              onClick={() => setSelectedPayment('cod')}
              style={{
                padding: '1.5rem',
                border: selectedPayment === 'cod' ? '2px solid #667eea' : '2px solid #e0e0e0',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backgroundColor: selectedPayment === 'cod' ? '#f8f9ff' : 'white'
              }}
              onMouseEnter={(e) => {
                if (selectedPayment !== 'cod') {
                  e.currentTarget.style.borderColor = '#667eea';
                  e.currentTarget.style.backgroundColor = '#f8f9ff';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedPayment !== 'cod') {
                  e.currentTarget.style.borderColor = '#e0e0e0';
                  e.currentTarget.style.backgroundColor = 'white';
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  border: selectedPayment === 'cod' ? '6px solid #667eea' : '2px solid #ddd',
                  transition: 'all 0.3s ease'
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>💵</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>Cash on Delivery</span>
                  </div>
                  <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>Pay with cash when your order arrives</p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Form - Only show for card payments */}
          {selectedPayment === 'card' && (
            <form onSubmit={handleSubmit}>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem', fontWeight: '600' }}>Card Details</h3>
              <div style={{
                padding: '1.25rem',
                border: '2px solid #e0e0e0',
                borderRadius: '12px',
                marginBottom: '1.5rem',
                transition: 'all 0.3s'
              }}>
                <CardElement options={{
                  style: {
                    base: {
                      fontSize: '16px',
                      color: '#424770',
                      '::placeholder': {
                        color: '#aab7c4',
                      },
                    },
                    invalid: {
                      color: '#9e2146',
                    },
                  },
                }} />
              </div>

              {error && (
                <div style={{ padding: '1rem', backgroundColor: '#ffe0e0', color: '#d32f2f', borderRadius: '12px', marginBottom: '1rem', borderLeft: '4px solid #d32f2f' }}>
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={!stripe || loading}
                style={{
                  width: '100%',
                  padding: '1.25rem',
                  background: loading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '1.2rem',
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
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: '20px',
                      height: '20px',
                      border: '3px solid rgba(255,255,255,0.3)',
                      borderTopColor: 'white',
                      borderRadius: '50%',
                      animation: 'spin 0.8s linear infinite'
                    }} />
                    Processing...
                  </span>
                ) : (
                  `Pay $${totalAmount.toFixed(2)} 💳`
                )}
              </button>
            </form>
          )}

          {/* PayPal & COD - Simple checkout button */}
          {(selectedPayment === 'paypal' || selectedPayment === 'cod') && (
            <form onSubmit={handleSubmit}>
              {error && (
                <div style={{ padding: '1rem', backgroundColor: '#ffe0e0', color: '#d32f2f', borderRadius: '12px', marginBottom: '1rem', borderLeft: '4px solid #d32f2f' }}>
                  {error}
                </div>
              )}

              <div style={{
                padding: '1.5rem',
                backgroundColor: selectedPayment === 'paypal' ? '#fff9e6' : '#e8f5e9',
                borderRadius: '12px',
                marginBottom: '1.5rem',
                textAlign: 'center'
              }}>
                <p style={{ margin: 0, fontSize: '1rem', color: '#333' }}>
                  {selectedPayment === 'paypal' 
                    ? '🅿️ You will be redirected to PayPal to complete your payment'
                    : '💵 Pay with cash when your order is delivered to your address'
                  }
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '1.25rem',
                  background: loading ? '#ccc' : selectedPayment === 'paypal' 
                    ? 'linear-gradient(135deg, #0070ba 0%, #003087 100%)' 
                    : 'linear-gradient(135deg, #2ed573 0%, #17a558 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '1.2rem',
                  fontWeight: '700',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: loading ? 'none' : '0 4px 15px rgba(0,0,0,0.2)'
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                  }
                }}
              >
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: '20px',
                      height: '20px',
                      border: '3px solid rgba(255,255,255,0.3)',
                      borderTopColor: 'white',
                      borderRadius: '50%',
                      animation: 'spin 0.8s linear infinite'
                    }} />
                    Processing...
                  </span>
                ) : (
                  selectedPayment === 'paypal' 
                    ? `Continue to PayPal 🅿️` 
                    : `Place Order - Pay on Delivery 💵`
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '12px', height: 'fit-content' }}>
        <h3 style={{ marginBottom: '1rem' }}>Order Summary</h3>
        <div style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #eee' }}>
          {cartItems.map(item => (
            <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>{item.name} x {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span>Tax</span><span>${tax.toFixed(2)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <span>Shipping</span><span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 'bold', borderTop: '2px solid #eee', paddingTop: '1rem' }}>
          <span>Total</span><span>${totalAmount.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

const Checkout = () => {
  return (
    <div className="container" style={{ maxWidth: '1400px', padding: '2rem 1rem' }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '2.5rem', fontWeight: '800', textAlign: 'center' }}>🛒 Checkout</h1>
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
      
      {/* CSS Animations */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Checkout;
