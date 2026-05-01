import { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useBilling } from '../Context/BillingContext';

// Sample product data
const products = [
  { id: 1, name: "Premium Wireless Headphones", price: "$299", category: "Electronics", image: "🎧", stock: 15 },
  { id: 2, name: "Minimalist Leather Backpack", price: "$89", category: "Fashion", image: "🎒", stock: 8 },
  { id: 3, name: "Smart Fitness Tracker", price: "$149", category: "Electronics", image: "⌚", stock: 22 },
  { id: 4, name: "Ceramic Coffee Set", price: "$55", category: "Home", image: "☕", stock: 12 },
  { id: 5, name: "Organic Cotton T-Shirt", price: "$35", category: "Fashion", image: "👕", stock: 30 },
  { id: 6, name: "Desk Lamp with Wireless Charger", price: "$79", category: "Home", image: "💡", stock: 5 },
];

const blogPosts = [
  { id: 1, title: "10 Tips for Better Productivity", date: "March 15, 2024", author: "Sarah Johnson", excerpt: "Discover proven strategies to boost your daily productivity and achieve more..." },
  { id: 2, title: "The Future of E-commerce", date: "March 10, 2024", author: "Mike Chen", excerpt: "Explore emerging trends and technologies shaping online shopping..." },
  { id: 3, title: "Sustainable Living Guide", date: "March 5, 2024", author: "Emma Watson", excerpt: "Simple changes you can make to live a more eco-friendly lifestyle..." },
];

// Homepage Component
const HomePage = () => {
  const { orders, loading } = useBilling();
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return '#f59e0b';
      case 'Processing': return '#3b82f6';
      case 'Shipped': return '#8b5cf6';
      case 'Delivered': return '#10b981';
      case 'Cancelled': return '#ef4444';
      default: return '#6b7280';
    }
  };

  // Get recent 5 orders
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="dashboard-home">
      <div className="welcome-banner">
        <h2>Welcome Back, User!</h2>
        <p>Your dashboard overview and statistics</p>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>Total Sales</h3>
            <p>$12,450</p>
            <span>+12% from last month</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>Active Users</h3>
            <p>1,234</p>
            <span>+5% this week</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>Total Orders</h3>
            <p>{orders.length}</p>
            <span>{orders.filter(o => o.status === 'Pending').length} pending</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <div className="stat-info">
            <h3>Rating</h3>
            <p>4.8/5</p>
            <span>Based on 892 reviews</span>
          </div>
        </div>
      </div>

      {/* Recent Billing Orders Section */}
      <div className="recent-activity">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3>📋 Recent Billing Orders</h3>
          <Link to="/Dashboard_Billing" style={{ color: '#c41e3a', textDecoration: 'none', fontSize: '13px', fontWeight: 500 }}>View All →</Link>
        </div>
        
        {loading ? (
          <div style={{ textAlign: 'center', padding: '30px', color: '#94a3b8' }}>Loading orders...</div>
        ) : recentOrders.length > 0 ? (
          <div className="activity-list">
            {recentOrders.map((order) => (
              <div key={order.order_id || order.orderId} className="activity-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontWeight: 600, color: '#c41e3a' }}>{order.order_id || order.orderId}</span>
                  <span style={{ marginLeft: '10px', color: '#475569' }}>{order.first_name || order.firstName} {order.last_name || order.lastName}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: '#1e293b', fontWeight: 500 }}>Rs. {order.total_amount || '0'}</span>
                  <span style={{ padding: '4px 10px', borderRadius: '12px', background: getStatusColor(order.status) + '20', color: getStatusColor(order.status), fontSize: '11px', fontWeight: 600 }}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '30px', color: '#94a3b8' }}>
            No billing orders yet. Complete a checkout to see orders here.
          </div>
        )}
      </div>
    </div>
  );
};

// Shop Page Component
const ShopPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = ['all', ...new Set(products.map(p => p.category))];
  
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="dashboard-shop">
      <div className="shop-header">
        <h2>Product Catalog</h2>
        <div className="shop-controls">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select 
            className="category-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat.toUpperCase()}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">{product.image}</div>
            <div className="product-details">
              <h3>{product.name}</h3>
              <p className="product-category">{product.category}</p>
              <div className="product-price">{product.price}</div>
              <div className="product-stock">Stock: {product.stock} units</div>
              <button className="product-btn">View Details</button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="no-results">No products found</div>
      )}
    </div>
  );
};

// Blog Page Component
const BlogPage = () => {
  const [selectedPost, setSelectedPost] = useState(null);
  
  return (
    <div className="dashboard-blog">
      <div className="blog-header">
        <h2>Latest Blog Posts</h2>
        <button className="new-post-btn">+ New Post</button>
      </div>
      
      <div className="blog-grid">
        {blogPosts.map(post => (
          <div key={post.id} className="blog-card" onClick={() => setSelectedPost(post)}>
            <div className="blog-image">📝</div>
            <div className="blog-content">
              <h3>{post.title}</h3>
              <div className="blog-meta">
                <span>By {post.author}</span>
                <span>{post.date}</span>
              </div>
              <p>{post.excerpt}</p>
              <button className="read-more">Read More →</button>
            </div>
          </div>
        ))}
      </div>
      
      {selectedPost && (
        <div className="blog-modal" onClick={() => setSelectedPost(null)}>
          <div className="blog-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedPost(null)}>×</button>
            <h2>{selectedPost.title}</h2>
            <div className="blog-meta">
              <span>By {selectedPost.author}</span>
              <span>{selectedPost.date}</span>
            </div>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>
          </div>
        </div>
      )}
    </div>
  );
};

// Contact Page Component
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="dashboard-contact">
      <div className="contact-header">
        <h2>Contact Us</h2>
        <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      </div>
      
      <div className="contact-container">
        <div className="contact-info">
          <div className="info-card">
            <div className="info-icon">📍</div>
            <h4>Visit Us</h4>
            <p>123 Business Street<br/>Suite 100<br/>New York, NY 10001</p>
          </div>
          
          <div className="info-card">
            <div className="info-icon">📧</div>
            <h4>Email Us</h4>
            <p>support@dashboard.com<br/>sales@dashboard.com</p>
          </div>
          
          <div className="info-card">
            <div className="info-icon">📞</div>
            <h4>Call Us</h4>
            <p>+1 (555) 123-4567<br/>Mon-Fri, 9am-6pm</p>
          </div>
        </div>
        
        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted && (
            <div className="success-message">
              ✓ Message sent successfully! We'll get back to you soon.
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="name">Your Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Your Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="subject">Subject *</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className={errors.subject ? 'error' : ''}
            />
            {errors.subject && <span className="error-message">{errors.subject}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Your Message *</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              className={errors.message ? 'error' : ''}
            ></textarea>
            {errors.message && <span className="error-message">{errors.message}</span>}
          </div>
          
          <button type="submit" className="submit-btn">SEND MESSAGE</button>
        </form>
      </div>
    </div>
  );
};

// Main Dashboard Component
export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar Navigation - Clean white style matching ContactMessages */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Dashboard</h2>
          <p>Admin Panel</p>
        </div>
        
        <nav className="sidebar-nav">
          <Link 
            to="/dashboard" 
            className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            <span className="nav-icon">🏠</span>
            <span>Home</span>
          </Link>
          
          <Link 
            to="/Dashboard_Shop" 
            className={`nav-link ${activeTab === 'shop' ? 'active' : ''}`}
            onClick={() => setActiveTab('shop')}
          >
            <span className="nav-icon">🛍️</span>
            <span>Shop</span>
          </Link>
          
          <Link 
            to="/Dashboard_Blog" 
            className={`nav-link ${activeTab === 'blog' ? 'active' : ''}`}
            onClick={() => setActiveTab('blog')}
          >
            <span className="nav-icon">📝</span>
            <span>Blog</span>
          </Link>
          
          <Link 
            to="/Home_product" 
            className={`nav-link ${activeTab === 'homeproduct' ? 'active' : ''}`}
            onClick={() => setActiveTab('homeproduct')}
          >
            <span className="nav-icon">🏠</span>
            <span>Home_Products</span>
          </Link>
          
          <Link 
            to="/Dashboard_Contact" 
            className={`nav-link ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => setActiveTab('contact')}
          >
            <span className="nav-icon">📧</span>
            <span>Contact</span>
          </Link>
          
          <Link 
            to="/Dashboard_Billing" 
            className={`nav-link ${activeTab === 'billing' ? 'active' : ''}`}
            onClick={() => setActiveTab('billing')}
          >
            <span className="nav-icon">💳</span>
            <span>Billing</span>
          </Link>
        </nav>
        
        <button className="logout-btn" onClick={handleLogout}>
          <span className="nav-icon">🚪</span>
          <span>Logout</span>
        </button>
      </aside>
      
      {/* Main Content Area */}
      <main className="main-content">
        <div className="top-bar">
          <div className="user-info">
            <span className="user-name">John Doe</span>
            <span className="user-role">Administrator</span>
          </div>
          <div className="top-bar-actions">
            <button className="notification-btn">🔔</button>
            <button className="settings-btn">⚙️</button>
          </div>
        </div>
        
        <div className="content-area">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </div>
      </main>
      
      {/* Styles - Clean white sidebar matching ContactMessages */}
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        .dashboard-container {
          display: flex;
          min-height: 100vh;
          background: #f5f7fb;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }
        
        /* Sidebar Styles - Clean white like ContactMessages */
        .sidebar {
          width: 260px;
          background: #ffffff;
          border-right: 1px solid #eef2f6;
          display: flex;
          flex-direction: column;
          position: fixed;
          height: 100vh;
          overflow-y: auto;
          z-index: 100;
        }
        
        .sidebar-header {
          padding: 24px 20px;
          border-bottom: 1px solid #eef2f6;
        }
        
        .sidebar-header h2 {
          font-size: 22px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: #1e293b;
          margin: 0;
        }
        
        .sidebar-header p {
          font-size: 11px;
          color: #64748b;
          font-weight: 500;
          margin-top: 4px;
        }
        
        .sidebar-nav {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 16px 12px;
        }
        
        .nav-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 14px;
          color: #475569;
          text-decoration: none;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.2s;
        }
        
        .nav-link:hover {
          background: #f1f5f9;
          color: #1e293b;
        }
        
        .nav-link.active {
          background: #f1f5f9;
          color: #1e293b;
        }
        
        .nav-icon {
          font-size: 16px;
        }
        
        .logout-btn {
          margin: 16px 12px;
          padding: 8px 14px;
          background: #fef2f2;
          border: none;
          color: #dc2626;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.2s;
        }
        
        .logout-btn:hover {
          background: #fee2e2;
        }
        
        /* Main Content Styles */
        .main-content {
          flex: 1;
          margin-left: 260px;
          display: flex;
          flex-direction: column;
        }
        
        .top-bar {
          background: white;
          padding: 12px 28px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #eef2f6;
        }
        
        .user-info {
          display: flex;
          flex-direction: column;
        }
        
        .user-name {
          font-weight: 600;
          color: #1e293b;
          font-size: 14px;
        }
        
        .user-role {
          font-size: 11px;
          color: #64748b;
          font-weight: 500;
        }
        
        .top-bar-actions {
          display: flex;
          gap: 6px;
        }
        
        .notification-btn, .settings-btn {
          background: none;
          border: none;
          font-size: 16px;
          cursor: pointer;
          padding: 6px;
          border-radius: 8px;
          color: #64748b;
          transition: background 0.2s;
        }
        
        .notification-btn:hover, .settings-btn:hover {
          background: #f1f5f9;
        }
        
        .content-area {
          padding: 20px 28px;
          overflow-y: auto;
        }
        
        /* Home Page Styles */
        .welcome-banner {
          background: linear-gradient(135deg, #c41e3a 0%, #8b152a 100%);
          color: white;
          padding: 28px 32px;
          border-radius: 16px;
          margin-bottom: 28px;
        }
        
        .welcome-banner h2 {
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 6px;
        }
        
        .welcome-banner p {
          font-size: 13px;
          opacity: 0.9;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 28px;
        }
        
        .stat-card {
          background: white;
          padding: 20px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          gap: 14px;
          border: 1px solid #eef2f6;
          transition: all 0.2s;
        }
        
        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        
        .stat-icon {
          font-size: 36px;
        }
        
        .stat-info h3 {
          font-size: 12px;
          color: #64748b;
          margin-bottom: 6px;
          font-weight: 500;
        }
        
        .stat-info p {
          font-size: 26px;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 4px;
        }
        
        .stat-info span {
          font-size: 11px;
          color: #10b981;
        }
        
        .recent-activity {
          background: white;
          padding: 20px;
          border-radius: 14px;
          border: 1px solid #eef2f6;
        }
        
        .recent-activity h3 {
          margin-bottom: 14px;
          color: #1e293b;
          font-size: 16px;
          font-weight: 600;
        }
        
        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .activity-item {
          padding: 10px 12px;
          background: #f8fafc;
          border-radius: 10px;
          color: #475569;
          font-size: 13px;
        }
        
        /* Shop Page Styles */
        .shop-header {
          margin-bottom: 28px;
        }
        
        .shop-header h2 {
          margin-bottom: 16px;
          color: #1e293b;
          font-size: 22px;
          font-weight: 600;
        }
        
        .shop-controls {
          display: flex;
          gap: 14px;
        }
        
        .search-input, .category-filter {
          padding: 8px 14px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          font-size: 13px;
          outline: none;
          transition: all 0.2s;
        }
        
        .search-input:focus, .category-filter:focus {
          border-color: #3b82f6;
        }
        
        .search-input {
          flex: 1;
        }
        
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 20px;
        }
        
        .product-card {
          background: white;
          border-radius: 14px;
          overflow: hidden;
          transition: all 0.2s;
          border: 1px solid #eef2f6;
        }
        
        .product-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }
        
        .product-image {
          font-size: 60px;
          text-align: center;
          padding: 30px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .product-details {
          padding: 16px;
        }
        
        .product-details h3 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 6px;
          color: #1e293b;
        }
        
        .product-category {
          color: #c41e3a;
          font-size: 11px;
          font-weight: 600;
          margin-bottom: 10px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .product-price {
          font-size: 20px;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 6px;
        }
        
        .product-stock {
          font-size: 11px;
          color: #64748b;
          margin-bottom: 14px;
        }
        
        .product-btn {
          width: 100%;
          padding: 8px;
          background: #0f172a;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 500;
          transition: background 0.2s;
        }
        
        .product-btn:hover {
          background: #c41e3a;
        }
        
        /* Blog Page Styles */
        .blog-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 28px;
        }
        
        .blog-header h2 {
          font-size: 22px;
          font-weight: 600;
          color: #1e293b;
        }
        
        .new-post-btn {
          padding: 8px 18px;
          background: #0f172a;
          color: white;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 500;
          transition: background 0.2s;
        }
        
        .new-post-btn:hover {
          background: #c41e3a;
        }
        
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 20px;
        }
        
        .blog-card {
          background: white;
          border-radius: 14px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.2s;
          border: 1px solid #eef2f6;
        }
        
        .blog-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }
        
        .blog-image {
          font-size: 50px;
          text-align: center;
          padding: 30px;
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        }
        
        .blog-content {
          padding: 16px;
        }
        
        .blog-content h3 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 10px;
          color: #1e293b;
        }
        
        .blog-meta {
          display: flex;
          gap: 14px;
          font-size: 11px;
          color: #64748b;
          margin-bottom: 10px;
        }
        
        .read-more {
          background: none;
          border: none;
          color: #c41e3a;
          cursor: pointer;
          margin-top: 10px;
          font-weight: 500;
          font-size: 12px;
        }
        
        .blog-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }
        
        .blog-modal-content {
          background: white;
          padding: 32px;
          border-radius: 20px;
          max-width: 550px;
          width: 90%;
          position: relative;
        }
        
        .close-modal {
          position: absolute;
          top: 16px;
          right: 20px;
          background: none;
          border: none;
          font-size: 28px;
          cursor: pointer;
          color: #64748b;
        }
        
        /* Contact Page Styles */
        .contact-header {
          text-align: center;
          margin-bottom: 40px;
        }
        
        .contact-header h2 {
          font-size: 26px;
          font-weight: 600;
          margin-bottom: 10px;
          color: #1e293b;
        }
        
        .contact-header p {
          color: #64748b;
          font-size: 13px;
        }
        
        .contact-container {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 32px;
        }
        
        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .info-card {
          background: white;
          padding: 20px;
          border-radius: 14px;
          text-align: center;
          border: 1px solid #eef2f6;
        }
        
        .info-icon {
          font-size: 32px;
          margin-bottom: 10px;
        }
        
        .info-card h4 {
          margin-bottom: 10px;
          color: #1e293b;
          font-size: 15px;
          font-weight: 600;
        }
        
        .info-card p {
          color: #64748b;
          font-size: 12px;
          line-height: 1.5;
        }
        
        .contact-form {
          background: white;
          padding: 24px;
          border-radius: 14px;
          border: 1px solid #eef2f6;
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 6px;
          font-weight: 500;
          color: #1e293b;
          font-size: 12px;
        }
        
        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          font-family: inherit;
          font-size: 13px;
          transition: all 0.2s;
          outline: none;
        }
        
        .form-group input:focus,
        .form-group textarea:focus {
          border-color: #3b82f6;
        }
        
        .form-group input.error,
        .form-group textarea.error {
          border-color: #dc2626;
        }
        
        .error-message {
          color: #dc2626;
          font-size: 11px;
          margin-top: 4px;
          display: block;
        }
        
        .success-message {
          background: #10b981;
          color: white;
          padding: 10px;
          border-radius: 10px;
          margin-bottom: 20px;
          text-align: center;
          font-size: 12px;
        }
        
        .submit-btn {
          width: 100%;
          padding: 10px;
          background: #0f172a;
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        
        .submit-btn:hover {
          background: #c41e3a;
        }
        
        .no-results {
          text-align: center;
          padding: 40px;
          color: #94a3b8;
          font-size: 13px;
        }
        
        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
            position: fixed;
            z-index: 100;
          }
          
          .main-content {
            margin-left: 0;
          }
          
          .contact-container {
            grid-template-columns: 1fr;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}