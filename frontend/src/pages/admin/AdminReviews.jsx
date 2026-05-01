import { useState, useEffect } from 'react';
import api from '../../utils/api';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      // Mock reviews data (replace with actual API call)
      setReviews([
        { _id: '1', user: 'John Doe', product: 'Wireless Headphones', rating: 5, comment: 'Excellent quality!', date: new Date(), approved: true },
        { _id: '2', user: 'Jane Smith', product: 'Smart Watch', rating: 4, comment: 'Great features', date: new Date(), approved: true },
        { _id: '3', user: 'Mike Johnson', product: 'Laptop', rating: 2, comment: 'Not as expected', date: new Date(), approved: false }
      ]);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = (reviewId) => {
    setReviews(reviews.map(r => r._id === reviewId ? { ...r, approved: true } : r));
    alert('✅ Review approved!');
  };

  const handleDelete = (reviewId) => {
    if (!window.confirm('Delete this review?')) return;
    setReviews(reviews.filter(r => r._id !== reviewId));
    alert('✅ Review deleted!');
  };

  const filteredReviews = filter === 'all' ? reviews : filter === 'pending' ? reviews.filter(r => !r.approved) : reviews.filter(r => r.approved);

  if (loading) return <div style={{ padding: '3rem', textAlign: 'center' }}>Loading...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '700' }}>⭐ Reviews & Ratings</h2>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {['all', 'approved', 'pending'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '0.75rem 1.25rem',
              backgroundColor: filter === f ? '#667eea' : '#f0f0f0',
              color: filter === f ? 'white' : '#333',
              border: 'none', borderRadius: '12px',
              cursor: 'pointer', fontWeight: '600', textTransform: 'capitalize'
            }}>{f}</button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {filteredReviews.length === 0 ? (
          <div style={{ background: 'white', borderRadius: '20px', padding: '3rem', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>⭐</p>
            <p style={{ color: '#666' }}>No reviews found</p>
          </div>
        ) : (
          filteredReviews.map(review => (
            <div key={review._id} style={{
              background: 'white', borderRadius: '20px', padding: '2rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              border: review.approved ? '2px solid #e8f5e9' : '2px solid #fff9e6'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '700' }}>{review.user}</h3>
                    <span style={{
                      padding: '0.4rem 0.8rem',
                      backgroundColor: review.approved ? '#e8f5e9' : '#fff9e6',
                      color: review.approved ? '#2ed573' : '#ffa502',
                      borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700'
                    }}>{review.approved ? '✅ Approved' : '⏳ Pending'}</span>
                  </div>
                  <p style={{ margin: '0 0 0.5rem 0', color: '#666' }}>Product: {review.product}</p>
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                    {'⭐'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {!review.approved && (
                    <button onClick={() => handleApprove(review._id)} style={{
                      padding: '0.5rem 1rem', backgroundColor: '#e8f5e9',
                      border: '1px solid #2ed573', borderRadius: '8px',
                      color: '#2ed573', cursor: 'pointer', fontWeight: '600'
                    }}>✅ Approve</button>
                  )}
                  <button onClick={() => handleDelete(review._id)} style={{
                    padding: '0.5rem 1rem', backgroundColor: '#fff0f0',
                    border: '1px solid #ff4757', borderRadius: '8px',
                    color: '#ff4757', cursor: 'pointer', fontWeight: '600'
                  }}>🗑️ Delete</button>
                </div>
              </div>
              <p style={{ margin: 0, color: '#333', lineHeight: '1.6' }}>"{review.comment}"</p>
              <p style={{ margin: '1rem 0 0 0', fontSize: '0.85rem', color: '#666' }}>
                {new Date(review.date).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminReviews;
