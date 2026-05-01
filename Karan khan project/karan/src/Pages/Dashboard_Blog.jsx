import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

// Local fallback image (SVG data URI - works offline)
const FALLBACK_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23f5f5f5'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-size='14'%3ENo Image%3C/text%3E%3C/svg%3E";

export default function Dashboard_Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching blog posts from:', `${API_URL}/blog-datasss`);
      
      const response = await fetch(`${API_URL}/blog-datasss`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log('Blog posts fetched:', data);
      
      const postsData = data.products || data || [];
      const sortedData = postsData.sort((a, b) => b.id - a.id);
      setPosts(sortedData);
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.message);
      
      if (err.message === 'Failed to fetch') {
        alert('❌ Cannot connect to backend server!\n\nPlease make sure:\n1. Backend server is running on http://localhost:5000\n2. MySQL database is connected');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddPost = async (formData, imageFile) => {
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('price', formData.price || 0);
      data.append('salePrice', formData.salePrice || 0);
      data.append('category', formData.category);
      data.append('stock', formData.stock || 0);
      data.append('description', formData.description);
      if (imageFile) data.append('image', imageFile);

      const response = await fetch(`${API_URL}/blog-datasss`, { 
        method: 'POST', 
        body: data 
      });
      
      if (!response.ok) throw new Error('Failed to add blog post');

      await fetchPosts();
      setShowForm(false);
      setSelectedPost(null);
      showMessage('Blog post added successfully!');
    } catch (error) {
      alert('Failed to add blog post: ' + error.message);
    }
  };

  const handleUpdate = async (id, formData, imageFile) => {
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('price', formData.price || 0);
      data.append('salePrice', formData.salePrice || 0);
      data.append('category', formData.category);
      data.append('stock', formData.stock || 0);
      data.append('description', formData.description);
      if (imageFile) data.append('image', imageFile);

      const response = await fetch(`${API_URL}/blog-datasss/${id}`, { 
        method: 'PUT', 
        body: data 
      });
      
      if (!response.ok) throw new Error('Failed to update');

      await fetchPosts();
      setShowForm(false);
      setSelectedPost(null);
      showMessage('Blog post updated successfully!');
    } catch (error) {
      alert('Failed to update: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this blog post from database?')) return;
    try {
      const response = await fetch(`${API_URL}/blog-datasss/${id}`, { 
        method: 'DELETE' 
      });
      
      if (!response.ok) throw new Error('Failed to delete');
      
      await fetchPosts();
      showMessage('Blog post deleted successfully!');
    } catch (error) {
      alert('Failed to delete: ' + error.message);
    }
  };

  const handleEditClick = (post) => {
    setSelectedPost(post);
    setShowForm(true);
    setTimeout(() => {
      document.getElementById('blog-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleAddClick = () => {
    setSelectedPost(null);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setSelectedPost(null);
  };

  const showMessage = (msg) => {
    setSuccessMessage(msg);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || post.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...new Set(posts.map(p => p.category))];

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f7fb' }}>
        <Sidebar />
        <main style={{ flex: 1, marginLeft: '260px' }}>
          <Header />
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <div style={{ fontSize: '18px', color: '#64748b' }}>Loading blog posts...</div>
            <div style={{ fontSize: '14px', color: '#94a3b8', marginTop: '10px' }}>Make sure backend server is running on http://localhost:5000</div>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f7fb' }}>
        <Sidebar />
        <main style={{ flex: 1, marginLeft: '260px' }}>
          <Header />
          <div style={{ padding: '32px', textAlign: 'center' }}>
            <div style={{ background: '#fef9c3', border: '1px solid #eab308', borderRadius: '12px', padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
              <h3 style={{ color: '#854d0e', marginBottom: '10px', fontSize: '18px' }}>⚠️ Connection Error</h3>
              <p style={{ color: '#854d0e' }}>Cannot connect to backend server at {API_URL}</p>
              <p style={{ fontSize: '14px', color: '#854d0e', marginTop: '10px' }}>
                Please make sure:<br/>
                1. Backend server is running on port 5000<br/>
                2. MySQL database is connected<br/>
                3. Run: node your-server-file.js
              </p>
              <button 
                onClick={fetchPosts}
                style={{ marginTop: '15px', padding: '8px 16px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 500 }}
              >
                🔄 Try Again
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f7fb' }}>
      <Sidebar />
      <main style={{ flex: 1, marginLeft: '260px' }}>
        <Header />
        <div style={{ padding: '20px 28px' }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h1 style={{ fontSize: '24px', fontWeight: 600, letterSpacing: '-0.01em', color: '#1e293b' }}>Blog Posts</h1>
                <p style={{ color: '#64748b', fontSize: '13px', marginTop: '2px' }}>{posts.length} total posts</p>
              </div>
              {!showForm && (
                <button 
                  onClick={handleAddClick}
                  style={{ padding: '8px 18px', background: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <span>+</span> Add Post
                </button>
              )}
            </div>

            {showSuccess && (
              <div style={{ position: 'fixed', top: '80px', right: '20px', background: '#10b981', color: 'white', padding: '8px 16px', borderRadius: '8px', zIndex: 1000, fontSize: '13px', fontWeight: 500, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                ✅ {successMessage}
              </div>
            )}

            {showForm && (
              <div id="blog-form" style={{ marginBottom: '24px' }}>
                <BlogForm 
                  postToEdit={selectedPost}
                  onSave={async (formData, imageFile) => {
                    if (selectedPost) {
                      await handleUpdate(selectedPost.id, formData, imageFile);
                    } else {
                      await handleAddPost(formData, imageFile);
                    }
                  }}
                  onCancel={handleCancelForm}
                />
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative', flex: 1, maxWidth: '280px' }}>
                <span style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '12px' }}>🔍</span>
                <input 
                  type="text" 
                  placeholder="Search posts..." 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)} 
                  style={{ padding: '8px 12px 8px 32px', border: '1px solid #e2e8f0', borderRadius: '8px', width: '100%', fontSize: '13px', background: 'white', outline: 'none' }} 
                />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <select 
                  value={categoryFilter} 
                  onChange={(e) => setCategoryFilter(e.target.value)} 
                  style={{ padding: '8px 14px', border: '1px solid #e2e8f0', borderRadius: '8px', background: 'white', cursor: 'pointer', fontSize: '13px', color: '#334155', outline: 'none' }}
                >
                  {categories.map(cat => <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>)}
                </select>
                <button onClick={fetchPosts} style={{ padding: '8px 16px', background: '#f1f5f9', color: '#334155', border: '1px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  🔄 Refresh
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', marginBottom: '28px' }}>
              {filteredPosts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '50px 20px', gridColumn: '1 / -1', background: 'white', borderRadius: '16px', color: '#94a3b8', fontSize: '14px' }}>
                  No blog posts found. Click "Add Post" to get started!
                </div>
              ) : (
                filteredPosts.map(post => (
                  <BlogCard 
                    key={post.id} 
                    post={post} 
                    onEdit={() => handleEditClick(post)} 
                    onDelete={() => handleDelete(post.id)} 
                  />
                ))
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', background: 'white', borderRadius: '12px', fontSize: '12px', fontWeight: 500, color: '#475569', border: '1px solid #eef2f6' }}>
              <span>📝 {posts.length} posts</span>
              <span>📂 {categories.length - 1} categories</span>
              <span>🖼️ {posts.filter(p => p.image).length} with images</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Blog Form Component - Professional compact design
function BlogForm({ postToEdit, onSave, onCancel }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [category, setCategory] = useState('Fashion');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    if (postToEdit) {
      setName(postToEdit.name || '');
      setPrice(postToEdit.price || '');
      setSalePrice(postToEdit.salePrice || '');
      setCategory(postToEdit.category || 'Fashion');
      setStock(postToEdit.stock || '');
      setDescription(postToEdit.description || '');
      if (postToEdit.image) {
        setImagePreview(`http://localhost:5000${postToEdit.image}`);
      }
    } else {
      setName('');
      setPrice('');
      setSalePrice('');
      setCategory('Fashion');
      setStock('');
      setDescription('');
      setImageFile(null);
      setImagePreview('');
    }
  }, [postToEdit]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = { name, price, salePrice, category, stock, description };
    
    if (!postToEdit && !imageFile) {
      alert('Please select a featured image');
      return;
    }
    
    onSave(formData, imageFile);
  };

  const categories = ['Fashion', 'Trends', 'Care Tips', 'Style Guide', 'News', 'Reviews'];

  return (
    <form onSubmit={handleSubmit} style={{ 
      padding: '20px', 
      background: 'white', 
      borderRadius: '16px', 
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      border: '1px solid #eef2f6'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ color: '#1e293b', margin: 0, fontSize: '16px', fontWeight: 600 }}>
          {postToEdit ? `✏️ Edit: ${postToEdit.name}` : '📝 New Post'}
        </h3>
      </div>
      
      <div style={{ marginBottom: '14px' }}>
        <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
          Post Title *
        </label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required
          style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none' }} 
        />
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
            Category *
          </label>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
            required
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none', background: 'white' }}
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
            Read Time (min)
          </label>
          <input 
            type="number" 
            value={stock} 
            onChange={(e) => setStock(e.target.value)} 
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none' }} 
          />
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
            Price (₹)
          </label>
          <input 
            type="number" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
            placeholder="Enter price"
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none' }} 
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
            Sale Price (₹)
          </label>
          <input 
            type="number" 
            value={salePrice} 
            onChange={(e) => setSalePrice(e.target.value)} 
            placeholder="Enter sale price"
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none' }} 
          />
        </div>
      </div>
      
      <div style={{ marginBottom: '14px' }}>
        <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
          Featured Image {!postToEdit ? '*' : '(Optional)'}
        </label>
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleImageChange} 
          required={!postToEdit}
          style={{ width: '100%', padding: '6px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none' }} 
        />
        {imagePreview && (
          <div style={{ marginTop: '10px' }}>
            <img src={imagePreview} alt="Preview" style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #eef2f6' }} />
          </div>
        )}
      </div>
      
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
          Content / Description *
        </label>
        <textarea 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          required
          rows="3" 
          style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', resize: 'vertical', outline: 'none' }} 
        />
      </div>
      
      <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
        <button 
          type="submit" 
          style={{ 
            flex: 1, 
            padding: '10px', 
            background: postToEdit ? '#3b82f6' : '#0f172a', 
            color: 'white', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: 'pointer', 
            fontWeight: 500, 
            fontSize: '13px'
          }}
        >
          {postToEdit ? 'Update' : 'Publish'}
        </button>
        <button 
          type="button" 
          onClick={onCancel} 
          style={{ flex: 1, padding: '10px', background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '13px' }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

// Blog Card Component - Compact professional design
function BlogCard({ post, onEdit, onDelete }) {
  const getImageUrl = () => {
    if (post.image && post.image !== 'null' && post.image !== 'undefined') {
      if (post.image.startsWith('http')) {
        return post.image;
      }
      return `http://localhost:5000${post.image}`;
    }
    return FALLBACK_IMAGE;
  };

  const imageUrl = getImageUrl();

  return (
    <div style={{ background: 'white', borderRadius: '14px', overflow: 'hidden', transition: 'all 0.2s', border: '1px solid #eef2f6' }}>
      <div style={{ width: '100%', height: '160px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <img 
          src={imageUrl} 
          alt={post.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          onError={(e) => {
            e.target.src = FALLBACK_IMAGE;
          }} 
        />
      </div>
      <div style={{ padding: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '10px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.3px' }}>
            {post.category || 'General'}
          </span>
          {post.stock > 0 && (
            <span style={{ fontSize: '10px', color: '#94a3b8' }}>📖 {post.stock} min</span>
          )}
        </div>
        <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#1e293b', marginBottom: '8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {post.name}
        </h3>
        <p style={{ color: '#64748b', fontSize: '11px', lineHeight: '1.4', marginBottom: '14px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {post.description?.substring(0, 100)}...
        </p>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={onEdit} style={{ flex: 1, padding: '8px', background: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '11px' }}>
            ✏️ Edit
          </button>
          <button onClick={onDelete} style={{ flex: 1, padding: '8px', background: '#fef2f2', color: '#dc2626', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '11px' }}>
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// Sidebar Component - Matching Dashboard_Shop style
function Sidebar() {
  const navigate = useNavigate();
  const handleLogout = () => navigate('/login');
  
  return (
    <aside style={{ width: '260px', background: '#ffffff', borderRight: '1px solid #eef2f6', position: 'fixed', height: '100vh', overflowY: 'auto', zIndex: 100 }}>
      <div style={{ padding: '24px 20px', borderBottom: '1px solid #eef2f6' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 600, letterSpacing: '-0.01em', color: '#1e293b' }}>Dashboard</h2>
        <p style={{ fontSize: '11px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}>Admin Panel</p>
      </div>
      <nav style={{ padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', color: '#475569', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
          <span style={{ fontSize: '16px' }}>🏠</span> <span>Home</span>
        </Link>
        <Link to="/Dashboard_Shop" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', color: '#475569', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
          <span style={{ fontSize: '16px' }}>🛍️</span> <span>Shop</span>
        </Link>
        <Link to="/Dashboard_Blog" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', background: '#f1f5f9', color: '#1e293b', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
          <span style={{ fontSize: '16px' }}>📝</span> <span>Blog</span>
        </Link>
        <Link to="/Home_product" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', color: '#475569', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
          <span style={{ fontSize: '16px' }}>🏠</span> <span>Home_Products</span>
        </Link>
        <Link to="/Dashboard_Contact" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', color: '#475569', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
          <span style={{ fontSize: '16px' }}>📧</span> <span>Contact</span>
        </Link>
      </nav>
      <button onClick={handleLogout} style={{ margin: '16px 12px', padding: '8px 14px', background: '#fef2f2', border: 'none', color: '#dc2626', borderRadius: '8px', cursor: 'pointer', width: 'calc(100% - 24px)', fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '16px' }}>🚪</span> <span>Logout</span>
      </button>
    </aside>
  );
}

// Header Component - Matching Dashboard_Shop style
function Header() {
  return (
    <div style={{ background: 'white', padding: '12px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eef2f6' }}>
      <div>
        <span style={{ fontWeight: 600, color: '#1e293b', fontSize: '14px' }}>John Doe</span><br />
        <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 500 }}>Blog Administrator</span>
      </div>
      <div>
        <button style={{ background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer', padding: '6px', borderRadius: '8px', color: '#64748b' }}>🔔</button>
        <button style={{ background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer', padding: '6px', borderRadius: '8px', marginLeft: '6px', color: '#64748b' }}>⚙️</button>
      </div>
    </div>
  );
}