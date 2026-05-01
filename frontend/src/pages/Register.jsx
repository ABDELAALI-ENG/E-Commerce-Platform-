import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const Register = () => {
  const navigate = useNavigate();
  const register = useAuthStore((state) => state.register);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...userData } = formData;
      await register(userData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = (password) => {
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 6) strength++;
    if (password.length >= 10) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['#ff4757', '#ffa502', '#ffd700', '#7bed9f', '#2ed573'];

  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem 1rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
        top: '-150px',
        left: '-150px',
        animation: 'float 8s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
        bottom: '-100px',
        right: '-100px',
        animation: 'float 10s ease-in-out infinite reverse'
      }} />
      <div style={{
        position: 'absolute',
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
        top: '50%',
        left: '10%',
        animation: 'float 12s ease-in-out infinite'
      }} />

      {/* Main Container */}
      <div style={{
        maxWidth: '1400px',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 520px 1fr',
        gap: '2rem',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Left Side - Features & Benefits */}
        <div style={{
          animation: 'slideInLeft 0.8s ease-out',
          color: 'white'
        }}>
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              marginBottom: '1rem',
              lineHeight: '1.2',
              textShadow: '0 2px 10px rgba(0,0,0,0.2)'
            }}>
              Why Join
              <br />
              ShopHub?
            </h2>
            <p style={{
              fontSize: '1.1rem',
              opacity: 0.9,
              lineHeight: '1.6',
              marginBottom: '2rem'
            }}>
              Unlock exclusive benefits and start your premium shopping journey today.
            </p>
          </div>

          {/* Feature Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { icon: '🎁', title: 'Exclusive Deals', desc: 'Members-only discounts up to 50% off', delay: '0.2s' },
              { icon: '⚡', title: 'Fast Delivery', desc: 'Free express shipping on orders $50+', delay: '0.4s' },
              { icon: '🛡️', title: 'Buyer Protection', desc: 'Full refund guarantee on all purchases', delay: '0.6s' },
              { icon: '💎', title: 'Premium Quality', desc: 'Curated products from top brands', delay: '0.8s' }
            ].map((feature, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '16px',
                  padding: '1.25rem',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  transition: 'all 0.3s ease',
                  cursor: 'default',
                  animation: `fadeInUp 0.6s ease-out ${feature.delay} both`,
                  transform: 'translateX(0)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(10px) scale(1.02)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0) scale(1)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    fontSize: '2rem',
                    width: '50px',
                    height: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px'
                  }}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem', fontWeight: '700' }}>
                      {feature.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>
                      {feature.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center - Registration Form */}
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          boxShadow: '0 25px 80px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.2)',
          overflow: 'hidden',
          animation: 'slideUp 0.6s ease-out',
          position: 'relative'
        }}>
        {/* Header Section */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '2.5rem 2rem 2rem',
          textAlign: 'center',
          position: 'relative'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            margin: '0 auto 1rem',
            backgroundColor: 'white',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            🛍️
          </div>
          <h1 style={{ 
            marginBottom: '0.5rem', 
            color: 'white',
            fontSize: '2rem',
            fontWeight: '700',
            letterSpacing: '-0.5px'
          }}>
            Join ShopHub
          </h1>
          <p style={{ 
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '0.95rem',
            margin: 0
          }}>
            Create your account to start shopping
          </p>
        </div>

        {/* Form Section */}
        <div style={{ padding: '2.5rem 2rem' }}>
          {error && (
            <div style={{
              padding: '1rem',
              backgroundColor: '#ffe0e0',
              color: '#d32f2f',
              borderRadius: '12px',
              marginBottom: '1.5rem',
              borderLeft: '4px solid #d32f2f',
              animation: 'shake 0.5s ease-in-out',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{ fontSize: '1.2rem' }}>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Name Field */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: '600',
                color: '#333',
                fontSize: '0.9rem',
                transition: 'color 0.3s',
                color: focusedField === 'name' ? '#667eea' : '#333'
              }}>
                Full Name
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.875rem 1rem',
                    border: `2px solid ${focusedField === 'name' ? '#667eea' : '#e0e0e0'}`,
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    outline: 'none',
                    backgroundColor: focusedField === 'name' ? '#f8f9ff' : 'white'
                  }}
                />
                <span style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '1.2rem',
                  opacity: focusedField === 'name' ? 1 : 0.3,
                  transition: 'opacity 0.3s'
                }}>
                  👤
                </span>
              </div>
            </div>

            {/* Email Field */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: '600',
                color: focusedField === 'email' ? '#667eea' : '#333',
                fontSize: '0.9rem',
                transition: 'color 0.3s'
              }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.875rem 1rem',
                    border: `2px solid ${focusedField === 'email' ? '#667eea' : '#e0e0e0'}`,
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    outline: 'none',
                    backgroundColor: focusedField === 'email' ? '#f8f9ff' : 'white'
                  }}
                />
                <span style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '1.2rem',
                  opacity: focusedField === 'email' ? 1 : 0.3,
                  transition: 'opacity 0.3s'
                }}>
                  📧
                </span>
              </div>
            </div>

            {/* Phone Field */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: '600',
                color: focusedField === 'phone' ? '#667eea' : '#333',
                fontSize: '0.9rem',
                transition: 'color 0.3s'
              }}>
                Phone Number (Optional)
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  style={{
                    width: '100%',
                    padding: '0.875rem 1rem',
                    border: `2px solid ${focusedField === 'phone' ? '#667eea' : '#e0e0e0'}`,
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    outline: 'none',
                    backgroundColor: focusedField === 'phone' ? '#f8f9ff' : 'white'
                  }}
                />
                <span style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '1.2rem',
                  opacity: focusedField === 'phone' ? 1 : 0.3,
                  transition: 'opacity 0.3s'
                }}>
                  📱
                </span>
              </div>
            </div>

            {/* Password Field */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: '600',
                color: focusedField === 'password' ? '#667eea' : '#333',
                fontSize: '0.9rem',
                transition: 'color 0.3s'
              }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.875rem 3rem 0.875rem 1rem',
                    border: `2px solid ${focusedField === 'password' ? '#667eea' : '#e0e0e0'}`,
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    outline: 'none',
                    backgroundColor: focusedField === 'password' ? '#f8f9ff' : 'white'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    opacity: 0.6,
                    transition: 'opacity 0.3s'
                  }}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
              {/* Password Strength Indicator */}
              {formData.password && (
                <div style={{ marginTop: '0.5rem' }}>
                  <div style={{
                    display: 'flex',
                    gap: '4px',
                    marginBottom: '0.25rem'
                  }}>
                    {[1, 2, 3, 4, 5].map((level) => (
                      <div
                        key={level}
                        style={{
                          flex: 1,
                          height: '4px',
                          borderRadius: '2px',
                          backgroundColor: level <= passwordStrength ? strengthColors[passwordStrength - 1] : '#e0e0e0',
                          transition: 'background-color 0.3s ease'
                        }}
                      />
                    ))}
                  </div>
                  <p style={{
                    fontSize: '0.75rem',
                    color: strengthColors[passwordStrength - 1] || '#999',
                    margin: 0,
                    textAlign: 'right'
                  }}>
                    {strengthLabels[passwordStrength - 1] || ''}
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.5rem', 
                fontWeight: '600',
                color: focusedField === 'confirmPassword' ? '#667eea' : '#333',
                fontSize: '0.9rem',
                transition: 'color 0.3s'
              }}>
                Confirm Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('confirmPassword')}
                  onBlur={() => setFocusedField(null)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.875rem 3rem 0.875rem 1rem',
                    border: `2px solid ${formData.confirmPassword && formData.confirmPassword !== formData.password ? '#ff4757' : focusedField === 'confirmPassword' ? '#667eea' : '#e0e0e0'}`,
                    borderRadius: '12px',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    outline: 'none',
                    backgroundColor: focusedField === 'confirmPassword' ? '#f8f9ff' : 'white'
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    opacity: 0.6,
                    transition: 'opacity 0.3s'
                  }}
                >
                  {showConfirmPassword ? '🙈' : '👁️'}
                </button>
              </div>
              {formData.confirmPassword && formData.confirmPassword !== formData.password && (
                <p style={{
                  color: '#ff4757',
                  fontSize: '0.8rem',
                  marginTop: '0.5rem',
                  margin: '0.5rem 0 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}>
                  ⚠️ Passwords do not match
                </p>
              )}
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
                marginBottom: '1.5rem',
                transition: 'all 0.3s ease',
                transform: loading ? 'scale(0.98)' : 'scale(1)',
                boxShadow: loading ? 'none' : '0 4px 15px rgba(102, 126, 234, 0.4)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(-2px) scale(1.02)';
                  e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                }
              }}
            >
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                  <span style={{
                    display: 'inline-block',
                    width: '20px',
                    height: '20px',
                    border: '3px solid rgba(255,255,255,0.3)',
                    borderTopColor: 'white',
                    borderRadius: '50%',
                    animation: 'spin 0.8s linear infinite'
                  }} />
                  Creating Account...
                </span>
              ) : (
                'Create Account'
              )}
            </button>

            <p style={{ 
              textAlign: 'center',
              color: '#666',
              fontSize: '0.95rem'
            }}>
              Already have an account?{' '}
              <Link 
                to="/login" 
                style={{ 
                  color: '#667eea',
                  fontWeight: '600',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                  position: 'relative'
                }}
                onMouseEnter={(e) => e.target.style.color = '#764ba2'}
                onMouseLeave={(e) => e.target.style.color = '#667eea'}
              >
                Login here
              </Link>
            </p>
          </form>
        </div>

        {/* Benefits Section */}
        <div style={{
          padding: '1.5rem 2rem',
          backgroundColor: '#f8f9ff',
          borderTop: '1px solid #e0e0e0'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ animation: 'fadeIn 0.6s ease-out 0.2s both' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>🚚</div>
              <p style={{ fontSize: '0.75rem', color: '#666', margin: 0 }}>Free Shipping</p>
            </div>
            <div style={{ animation: 'fadeIn 0.6s ease-out 0.4s both' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>🔒</div>
              <p style={{ fontSize: '0.75rem', color: '#666', margin: 0 }}>Secure Payment</p>
            </div>
            <div style={{ animation: 'fadeIn 0.6s ease-out 0.6s both' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>💯</div>
              <p style={{ fontSize: '0.75rem', color: '#666', margin: 0 }}>Best Quality</p>
            </div>
          </div>
        </div>
      </div>

        {/* Right Side - Testimonials & Social Proof */}
        <div style={{
          animation: 'slideInRight 0.8s ease-out',
          color: 'white'
        }}>
          {/* Stats Section */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '2rem',
            marginBottom: '2rem',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            animation: 'fadeInUp 0.6s ease-out 0.3s both'
          }}>
            <h3 style={{
              margin: '0 0 1.5rem 0',
              fontSize: '1.3rem',
              fontWeight: '700',
              textAlign: 'center'
            }}>
              Join Our Community
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.5rem'
            }}>
              {[
                { value: '50K+', label: 'Happy Customers', icon: '😊' },
                { value: '10K+', label: 'Products', icon: '📦' },
                { value: '4.9★', label: 'Average Rating', icon: '⭐' },
                { value: '24/7', label: 'Support', icon: '💬' }
              ].map((stat, index) => (
                <div
                  key={index}
                  style={{
                    textAlign: 'center',
                    padding: '1rem',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.25rem' }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '1.5rem',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            animation: 'fadeInUp 0.6s ease-out 0.5s both'
          }}>
            <h3 style={{
              margin: '0 0 1rem 0',
              fontSize: '1.2rem',
              fontWeight: '700',
              textAlign: 'center'
            }}>
              What Customers Say
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                {
                  name: 'Sarah M.',
                  avatar: '👩',
                  text: 'Amazing quality and fast delivery! Best online shopping experience.',
                  rating: 5
                },
                {
                  name: 'James K.',
                  avatar: '👨',
                  text: 'Great prices and excellent customer service. Highly recommend!',
                  rating: 5
                }
              ].map((testimonial, index) => (
                <div
                  key={index}
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    padding: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(-5px)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'rgba(255, 255, 255, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem'
                    }}>
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>{testimonial.name}</div>
                      <div style={{ fontSize: '0.9rem' }}>
                        {'⭐'.repeat(testimonial.rating)}
                      </div>
                    </div>
                  </div>
                  <p style={{
                    margin: 0,
                    fontSize: '0.9rem',
                    lineHeight: '1.5',
                    opacity: 0.95
                  }}>
                    "{testimonial.text}"
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Trust Badges */}
          <div style={{
            marginTop: '1.5rem',
            textAlign: 'center',
            animation: 'fadeInUp 0.6s ease-out 0.7s both'
          }}>
            <p style={{
              fontSize: '0.85rem',
              opacity: 0.8,
              marginBottom: '1rem'
            }}>
              Trusted by leading brands
            </p>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1.5rem',
              fontSize: '2rem',
              opacity: 0.7
            }}>
              <span title="Visa">💳</span>
              <span title="PayPal">🅿️</span>
              <span title="Apple Pay">🍎</span>
              <span title="Google Pay">🔵</span>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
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

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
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

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Responsive Design */
        @media (max-width: 1200px) {
          .register-container {
            grid-template-columns: 1fr !important;
            max-width: 600px !important;
          }
          .left-side, .right-side {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Register;
