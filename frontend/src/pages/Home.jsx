import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [keyword, setKeyword] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const addToCart = useCartStore((state) => state.addToCart);
  const { isAuthenticated } = useAuthStore();
  const [cartAnimation, setCartAnimation] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [selectedCategory, keyword, page]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({ pageNumber: page });
      if (selectedCategory) params.append('category', selectedCategory);
      if (keyword) params.append('keyword', keyword);

      const { data } = await api.get(`/products?${params}`);
      setProducts(data.products);
      setPages(data.pages);
      
      // Set first 4 products as featured
      if (page === 1 && !selectedCategory && !keyword) {
        setFeaturedProducts(data.products.slice(0, 4));
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const { data } = await api.get('/products/categories');
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    
    if (!keyword.trim()) {
      alert('Please enter a search term');
      return;
    }
    
    setPage(1);
    setIsSearching(true);
    
    console.log('Searching for:', keyword);
    
    // Force re-fetch by updating state which triggers useEffect
    const params = new URLSearchParams({ pageNumber: 1 });
    if (selectedCategory) params.append('category', selectedCategory);
    if (keyword) params.append('keyword', keyword);

    api.get(`/products?${params}`)
      .then(({ data }) => {
        console.log('Search results:', data);
        setProducts(data.products);
        setPages(data.pages);
        if (page === 1 && !selectedCategory && !keyword) {
          setFeaturedProducts(data.products.slice(0, 4));
        }
        setIsSearching(false);
        // Scroll to products section
        setTimeout(() => {
          document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      })
      .catch(error => {
        console.error('Error searching products:', error);
        alert('Search failed. Please try again.');
        setIsSearching(false);
      });
  };

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setCartAnimation(true);
    setTimeout(() => setCartAnimation(false), 1000);
  };

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 64px)',
      perspective: '1000px',
      transformStyle: 'preserve-3d'
    }}>
      {/* Hero Section with 3D Effects */}
      <section style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '5rem 2rem',
        position: 'relative',
        overflow: 'hidden',
        transformStyle: 'preserve-3d',
        boxShadow: '0 20px 60px rgba(102, 126, 234, 0.3)'
      }}>
        {/* 3D Animated Background Elements */}
        <div style={{
          position: 'absolute',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          top: '-100px',
          right: '-100px',
          animation: 'float3D 8s ease-in-out infinite',
          transform: 'translateZ(50px)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
        }} />
        <div style={{
          position: 'absolute',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.08)',
          bottom: '-50px',
          left: '-50px',
          animation: 'float3D 10s ease-in-out infinite reverse',
          transform: 'translateZ(30px)',
          boxShadow: '0 15px 40px rgba(0,0,0,0.15)'
        }} />
        <div style={{
          position: 'absolute',
          width: '150px',
          height: '150px',
          borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
          background: 'rgba(255, 255, 255, 0.06)',
          top: '50%',
          left: '50%',
          animation: 'morph3D 12s ease-in-out infinite',
          transform: 'translateZ(20px) rotate(45deg)',
          filter: 'blur(2px)'
        }} />

        <div className="container" style={{
          maxWidth: '1400px',
          position: 'relative',
          zIndex: 1
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'center'
          }}>
            {/* Left Content with 3D */}
            <div style={{ 
              color: 'white', 
              animation: 'slideInLeft3D 1s ease-out',
              transform: 'translateZ(40px)',
              transformStyle: 'preserve-3d'
            }}>
              <h1 style={{
                fontSize: '3.5rem',
                fontWeight: '800',
                marginBottom: '1.5rem',
                lineHeight: '1.2',
                textShadow: '0 4px 20px rgba(0,0,0,0.3), 0 0 40px rgba(255,255,255,0.1)',
                transform: 'translateZ(30px)'
              }}>
                Discover Amazing
                <br />
                Products
              </h1>
              <p style={{
                fontSize: '1.2rem',
                opacity: 0.95,
                marginBottom: '2rem',
                lineHeight: '1.6',
                transform: 'translateZ(20px)',
                textShadow: '0 2px 10px rgba(0,0,0,0.2)'
              }}>
                Shop the latest trends with exclusive deals and fast delivery. Join thousands of happy customers today!
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{
                    padding: '1rem 2rem',
                    backgroundColor: 'white',
                    color: '#667eea',
                    border: 'none',
                    borderRadius: '16px',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.1) inset',
                    transform: 'translateZ(50px)',
                    transformStyle: 'preserve-3d'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-5px) translateZ(60px) scale(1.05) rotateX(5deg)';
                    e.target.style.boxShadow = '0 20px 50px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.2) inset';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0) translateZ(50px) scale(1) rotateX(0deg)';
                    e.target.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.1) inset';
                  }}
                >
                  Shop Now 🛍️
                </button>
                {!isAuthenticated && (
                  <Link
                    to="/register"
                    style={{
                      padding: '1rem 2rem',
                      backgroundColor: 'transparent',
                      color: 'white',
                      border: '2px solid white',
                      borderRadius: '12px',
                      fontSize: '1.1rem',
                      fontWeight: '700',
                      cursor: 'pointer',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = 'white';
                      e.target.style.color = '#667eea';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = 'white';
                    }}
                  >
                    Sign Up
                  </Link>
                )}
              </div>
            </div>

            {/* Right Content - Search & Categories with 3D */}
            <div style={{ 
              animation: 'slideInRight3D 1s ease-out',
              transform: 'translateZ(40px)',
              transformStyle: 'preserve-3d'
            }}>
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderRadius: '24px',
                padding: '2rem',
                boxShadow: '0 25px 70px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.2) inset',
                transform: 'translateZ(30px)',
                transition: 'transform 0.4s ease, box-shadow 0.4s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateZ(50px) rotateY(-2deg)';
                e.currentTarget.style.boxShadow = '0 35px 90px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.3) inset';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateZ(30px) rotateY(0deg)';
                e.currentTarget.style.boxShadow = '0 25px 70px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.2) inset';
              }}
              >
                <h3 style={{
                  margin: '0 0 1.5rem 0',
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#333'
                }}>
                  🔍 Find What You Need
                </h3>
                
                <form onSubmit={handleSearch} style={{ marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleSearch(e);
                        }
                      }}
                      style={{
                        flex: 1,
                        padding: '1rem',
                        border: '2px solid #e0e0e0',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        outline: 'none',
                        transition: 'all 0.3s'
                      }}
                      onFocus={(e) => e.target.style.borderColor = '#667eea'}
                      onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                    />
                    <button
                      type="submit"
                      disabled={isSearching}
                      style={{
                        padding: '1rem 1.5rem',
                        background: isSearching ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        cursor: isSearching ? 'not-allowed' : 'pointer',
                        fontSize: '1.2rem',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minWidth: '60px'
                      }}
                      onMouseEnter={(e) => {
                        if (!isSearching) e.target.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)';
                      }}
                    >
                      {isSearching ? (
                        <div style={{
                          width: '20px',
                          height: '20px',
                          border: '3px solid rgba(255,255,255,0.3)',
                          borderTopColor: 'white',
                          borderRadius: '50%',
                          animation: 'spin 0.8s linear infinite'
                        }} />
                      ) : (
                        '🔎'
                      )}
                    </button>
                  </div>
                </form>

                <div>
                  <p style={{
                    margin: '0 0 1rem 0',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#666'
                  }}>
                    Browse by Category:
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <button
                      onClick={() => { setSelectedCategory(''); setPage(1); }}
                      style={{
                        padding: '0.6rem 1rem',
                        backgroundColor: !selectedCategory ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f0f0f0',
                        background: !selectedCategory ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f0f0f0',
                        color: !selectedCategory ? 'white' : '#333',
                        border: 'none',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      All
                    </button>
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => { setSelectedCategory(category); setPage(1); }}
                        style={{
                          padding: '0.6rem 1rem',
                          backgroundColor: selectedCategory === category ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f0f0f0',
                          background: selectedCategory === category ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f0f0f0',
                          color: selectedCategory === category ? 'white' : '#333',
                          border: 'none',
                          borderRadius: '20px',
                          cursor: 'pointer',
                          fontSize: '0.85rem',
                          fontWeight: '600',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          if (selectedCategory !== category) {
                            e.target.style.backgroundColor = '#e0e0e0';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (selectedCategory !== category) {
                            e.target.style.backgroundColor = '#f0f0f0';
                          }
                        }}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      {featuredProducts.length > 0 && page === 1 && !selectedCategory && !keyword && (
        <section style={{ padding: '4rem 2rem', backgroundColor: '#f8f9ff' }}>
          <div className="container" style={{ maxWidth: '1400px' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                marginBottom: '0.5rem',
                color: '#333'
              }}>
                ⭐ Featured Products
              </h2>
              <p style={{ color: '#666', fontSize: '1.1rem' }}>Handpicked just for you</p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem'
            }}>
              {featuredProducts.map((product, index) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  delay={`${index * 0.1}s`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Benefits Section */}
      <section style={{ padding: '3rem 2rem', backgroundColor: 'white' }}>
        <div className="container" style={{ maxWidth: '1400px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $100' },
              { icon: '🔒', title: 'Secure Payment', desc: '100% protected checkout' },
              { icon: '💯', title: 'Quality Guarantee', desc: 'Premium products only' },
              { icon: '🎧', title: '24/7 Support', desc: 'Always here to help' }
            ].map((benefit, index) => (
              <div
                key={index}
                style={{
                  textAlign: 'center',
                  padding: '2.5rem 2rem',
                  borderRadius: '20px',
                  transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
                  animation: `fadeInUp3D 0.8s ease-out ${index * 0.1}s both`,
                  transformStyle: 'preserve-3d',
                  transform: 'translateZ(0px)',
                  background: 'linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.03) inset'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px) translateZ(30px) rotateX(5deg)';
                  e.currentTarget.style.boxShadow = '0 25px 60px rgba(102, 126, 234, 0.25), 0 0 0 1px rgba(102, 126, 234, 0.1) inset';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) translateZ(0px) rotateX(0deg)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.03) inset';
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{benefit.icon}</div>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem', fontWeight: '700' }}>
                  {benefit.title}
                </h3>
                <p style={{ margin: 0, color: '#666' }}>{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Products Section */}
      <section id="products-section" style={{ padding: '4rem 2rem' }}>
        <div className="container" style={{ maxWidth: '1400px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: '800',
              marginBottom: '0.5rem',
              color: '#333'
            }}>
              🛍️ {keyword ? `Search Results for "${keyword}"` : 'All Products'}
            </h2>
            <p style={{ color: '#666', fontSize: '1.1rem' }}>
              {keyword 
                ? `Found ${products.length} product(s) matching your search`
                : selectedCategory 
                  ? `Showing ${selectedCategory}` 
                  : 'Browse our complete collection'
              }
            </p>
            {keyword && (
              <button
                onClick={() => { setKeyword(''); setPage(1); }}
                style={{
                  marginTop: '1rem',
                  padding: '0.5rem 1rem',
                  backgroundColor: '#f0f0f0',
                  border: 'none',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#667eea',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#e0e0e0'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#f0f0f0'}
              >
                ✕ Clear Search
              </button>
            )}
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <div style={{
                display: 'inline-block',
                width: '50px',
                height: '50px',
                border: '4px solid #f0f0f0',
                borderTopColor: '#667eea',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite'
              }} />
              <p style={{ marginTop: '1rem', color: '#666' }}>Loading amazing products...</p>
            </div>
          ) : products.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '4rem 2rem',
              backgroundColor: '#f8f9ff',
              borderRadius: '24px'
            }}>
              <div style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>🔍</div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '0.5rem', color: '#333' }}>
                No products found
              </h3>
              <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                {keyword 
                  ? `We couldn't find any products matching "${keyword}"`
                  : 'No products available in this category'
                }
              </p>
              <button
                onClick={() => {
                  setKeyword('');
                  setSelectedCategory('');
                  setPage(1);
                }}
                style={{
                  padding: '1rem 2rem',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontSize: '1rem',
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
                View All Products
              </button>
            </div>
          ) : (
            <>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '2rem',
                marginBottom: '3rem'
              }}>
                {products.map((product, index) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    delay={`${(index % 12) * 0.05}s`}
                  />
                ))}
              </div>

              {/* Pagination */}
              {pages > 1 && (
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  marginTop: '2rem'
                }}>
                  {Array.from({ length: pages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => {
                        setPage(pageNum);
                        document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      style={{
                        padding: '0.75rem 1.25rem',
                        backgroundColor: page === pageNum ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'white',
                        background: page === pageNum ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'white',
                        color: page === pageNum ? 'white' : '#333',
                        border: page === pageNum ? 'none' : '2px solid #e0e0e0',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        fontWeight: page === pageNum ? '700' : '600',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        minWidth: '50px'
                      }}
                      onMouseEnter={(e) => {
                        if (page !== pageNum) {
                          e.target.style.borderColor = '#667eea';
                          e.target.style.transform = 'translateY(-2px)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (page !== pageNum) {
                          e.target.style.borderColor = '#e0e0e0';
                          e.target.style.transform = 'translateY(0)';
                        }
                      }}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CSS Animations with 3D */}
      <style>{`
        @keyframes float3D {
          0%, 100% {
            transform: translateY(0px) translateZ(50px) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) translateZ(70px) rotate(180deg);
          }
        }

        @keyframes morph3D {
          0%, 100% {
            border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
            transform: translateZ(20px) rotate(0deg) scale(1);
          }
          25% {
            border-radius: 58% 42% 75% 25% / 76% 46% 54% 24%;
          }
          50% {
            border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%;
            transform: translateZ(40px) rotate(180deg) scale(1.1);
          }
          75% {
            border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%;
          }
        }

        @keyframes slideInLeft3D {
          from {
            opacity: 0;
            transform: translateX(-80px) translateZ(-50px) rotateY(15deg);
          }
          to {
            opacity: 1;
            transform: translateX(0) translateZ(40px) rotateY(0deg);
          }
        }

        @keyframes slideInRight3D {
          from {
            opacity: 0;
            transform: translateX(80px) translateZ(-50px) rotateY(-15deg);
          }
          to {
            opacity: 1;
            transform: translateX(0) translateZ(40px) rotateY(0deg);
          }
        }

        @keyframes fadeInUp3D {
          from {
            opacity: 0;
            transform: translateY(50px) translateZ(-30px) rotateX(10deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) translateZ(0) rotateX(0deg);
          }
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @keyframes cartBounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
};

// Product Card Component with 3D
const ProductCard = ({ product, onAddToCart, delay }) => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [imageError, setImageError] = useState(false);
  const [cardRotation, setCardRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    setCardRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setCardRotation({ x: 0, y: 0 });
  };

  return (
    <div
      onClick={() => navigate(`/product/${product._id}`)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        backgroundColor: 'white',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 8px 30px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.05) inset',
        transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
        cursor: 'pointer',
        animation: `fadeInUp3D 0.8s ease-out ${delay} both`,
        position: 'relative',
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${cardRotation.x}deg) rotateY(${cardRotation.y}deg) translateZ(0px)`,
        willChange: 'transform'
      }}
    >
      {/* Product Image with 3D */}
      <div style={{
        height: '280px',
        backgroundColor: '#f8f9ff',
        position: 'relative',
        overflow: 'hidden',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.5s ease'
      }}>
        {product.images?.[0]?.url && !imageError ? (
          <img
            src={product.images[0].url}
            alt={product.images[0].alt || product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.4s ease'
            }}
            onError={() => setImageError(true)}
          />
        ) : (
          <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '5rem',
            background: 'linear-gradient(135deg, #667eea20 0%, #764ba220 100%)'
          }}>
            📦
          </div>
        )}
        
        {/* Stock Badge */}
        {product.stock <= 5 && product.stock > 0 && (
          <div style={{
            position: 'absolute',
            top: '1rem',
            left: '1rem',
            padding: '0.4rem 0.8rem',
            backgroundColor: '#ff4757',
            color: 'white',
            borderRadius: '20px',
            fontSize: '0.75rem',
            fontWeight: '700',
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            Only {product.stock} left!
          </div>
        )}

        {product.stock === 0 && (
          <div style={{
            position: 'absolute',
            top: '1rem',
            left: '1rem',
            padding: '0.4rem 0.8rem',
            backgroundColor: '#333',
            color: 'white',
            borderRadius: '20px',
            fontSize: '0.75rem',
            fontWeight: '700'
          }}>
            Out of Stock
          </div>
        )}
      </div>

      {/* Product Info with 3D */}
      <div style={{ 
        padding: '1.5rem',
        transformStyle: 'preserve-3d',
        transform: 'translateZ(20px)'
      }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <span style={{
            fontSize: '0.8rem',
            color: '#667eea',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            {product.category}
          </span>
        </div>

        <h3 style={{
          fontSize: '1.2rem',
          marginBottom: '0.75rem',
          fontWeight: '700',
          color: '#333',
          lineHeight: '1.4',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical'
        }}>
          {product.name}
        </h3>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem'
        }}>
          <span style={{
            fontSize: '1.6rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            ${product.price.toFixed(2)}
          </span>
          {product.ratings?.count > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <span style={{ color: '#ffa502' }}>⭐</span>
              <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>
                {product.ratings.average.toFixed(1)}
              </span>
            </div>
          )}
        </div>

        {/* Only show Add to Cart button for non-admin users */}
        {user?.role !== 'admin' && (
          <button
            onClick={(e) => onAddToCart(product, e)}
            disabled={product.stock === 0}
            style={{
              width: '100%',
              padding: '1rem',
              background: product.stock === 0 ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '16px',
              fontSize: '1rem',
              fontWeight: '700',
              cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
              transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transform: 'translateZ(30px)',
              transformStyle: 'preserve-3d',
              boxShadow: product.stock > 0 ? '0 8px 20px rgba(102, 126, 234, 0.3), 0 0 0 1px rgba(255,255,255,0.1) inset' : 'none'
            }}
            onMouseEnter={(e) => {
              if (product.stock > 0) {
                e.target.style.transform = 'translateY(-3px) translateZ(40px) scale(1.05) rotateX(5deg)';
                e.target.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.5), 0 0 0 1px rgba(255,255,255,0.2) inset';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateZ(30px) scale(1) rotateX(0deg)';
              e.target.style.boxShadow = product.stock > 0 ? '0 8px 20px rgba(102, 126, 234, 0.3), 0 0 0 1px rgba(255,255,255,0.1) inset' : 'none';
            }}
          >
            {product.stock === 0 ? '❌ Out of Stock' : '🛒 Add to Cart'}
          </button>
        )}
      </div>
    </div>
  );
};

export default Home;
