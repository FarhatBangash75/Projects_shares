import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

export default function Dashboard_Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Attempting to fetch from:', `${API_URL}/products`);
      
      const response = await fetch(`${API_URL}/products`);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log('Products fetched successfully:', data.length);
      
      const sortedData = data.sort((a, b) => b.id - a.id);
      setProducts(sortedData);
    } catch (err) {
      console.error('Fetch error details:', err);
      setError(err.message);
      
      // Show specific error messages
      if (err.message === 'Failed to fetch') {
        alert('❌ Cannot connect to backend server!\n\nPlease make sure:\n1. Backend server is running on http://localhost:5000\n2. MySQL database is connected\n3. No firewall blocking the connection');
      } else {
        alert('Failed to load products: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (formData, imageFile) => {
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('price', formData.price);
      data.append('salePrice', formData.salePrice);
      data.append('category', formData.category);
      data.append('stock', formData.stock);
      data.append('description', formData.description);
      if (imageFile) data.append('image', imageFile);

      const response = await fetch(`${API_URL}/products`, { method: 'POST', body: data });
      if (!response.ok) throw new Error('Failed to add product');

      await fetchProducts();
      setShowForm(false);
      setSelectedProduct(null);
      showMessage('Product added successfully!');
    } catch (error) {
      alert('Failed to add product: ' + error.message);
    }
  };

  const handleUpdate = async (id, formData, imageFile) => {
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('price', formData.price);
      data.append('salePrice', formData.salePrice);
      data.append('category', formData.category);
      data.append('stock', formData.stock);
      data.append('description', formData.description);
      if (imageFile) data.append('image', imageFile);

      const response = await fetch(`${API_URL}/products/${id}`, { method: 'PUT', body: data });
      if (!response.ok) throw new Error('Failed to update');

      await fetchProducts();
      setShowForm(false);
      setSelectedProduct(null);
      showMessage('Product updated successfully!');
    } catch (error) {
      alert('Failed to update: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product from database?')) return;
    try {
      const response = await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete');
      await fetchProducts();
      showMessage('Product deleted successfully!');
    } catch (error) {
      alert('Failed to delete: ' + error.message);
    }
  };

  const handleEditClick = (product) => {
    console.log('Editing product:', product);
    setSelectedProduct(product);
    setShowForm(true);
    setTimeout(() => {
      document.getElementById('product-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleAddClick = () => {
    setSelectedProduct(null);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setSelectedProduct(null);
  };

  const showMessage = (msg) => {
    setSuccessMessage(msg);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...new Set(products.map(p => p.category))];

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f7fb' }}>
        <Sidebar />
        <main style={{ flex: 1, marginLeft: '260px' }}>
          <Header />
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <div style={{ fontSize: '18px', color: '#64748b' }}>Loading products from database...</div>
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
                onClick={fetchProducts}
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
                <h1 style={{ fontSize: '24px', fontWeight: 600, letterSpacing: '-0.01em', color: '#1e293b' }}>Products</h1>
                <p style={{ color: '#64748b', fontSize: '13px', marginTop: '2px' }}>{products.length} total products</p>
              </div>
              {!showForm && (
                <button 
                  onClick={handleAddClick}
                  style={{ padding: '8px 18px', background: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 500, fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <span>+</span> Add Product
                </button>
              )}
            </div>

            {showSuccess && (
              <div style={{ position: 'fixed', top: '80px', right: '20px', background: '#10b981', color: 'white', padding: '8px 16px', borderRadius: '8px', zIndex: 1000, fontSize: '13px', fontWeight: 500, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                ✅ {successMessage}
              </div>
            )}

            {showForm && (
              <div id="product-form" style={{ marginBottom: '24px' }}>
                <ProductForm 
                  productToEdit={selectedProduct}
                  onSave={async (formData, imageFile) => {
                    if (selectedProduct) {
                      await handleUpdate(selectedProduct.id, formData, imageFile);
                    } else {
                      await handleAddProduct(formData, imageFile);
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
                  placeholder="Search products..." 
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
                <button onClick={fetchProducts} style={{ padding: '8px 16px', background: '#f1f5f9', color: '#334155', border: '1px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  🔄 Refresh
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px', marginBottom: '28px' }}>
              {filteredProducts.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '50px 20px', gridColumn: '1 / -1', background: 'white', borderRadius: '16px', color: '#94a3b8', fontSize: '14px' }}>
                  No products found. Click "Add Product" to get started!
                </div>
              ) : (
                filteredProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onEdit={() => handleEditClick(product)} 
                    onDelete={() => handleDelete(product.id)} 
                  />
                ))
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', background: 'white', borderRadius: '12px', fontSize: '12px', fontWeight: 500, color: '#475569', border: '1px solid #eef2f6' }}>
              <span>📦 {products.length} products</span>
              <span>💰 ₹{products.reduce((s, p) => s + parseFloat(p.price), 0).toLocaleString()}</span>
              <span>📊 {products.reduce((s, p) => s + p.stock, 0)} in stock</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Product Form Component (same as before)
function ProductForm({ productToEdit, onSave, onCancel }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [category, setCategory] = useState('Wallets');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    if (productToEdit) {
      setName(productToEdit.name || '');
      setPrice(productToEdit.price || '');
      setSalePrice(productToEdit.salePrice || '');
      setCategory(productToEdit.category || 'Wallets');
      setStock(productToEdit.stock || '');
      setDescription(productToEdit.description || '');
      if (productToEdit.image) {
        setImagePreview(`http://localhost:5000${productToEdit.image}`);
      }
    } else {
      setName('');
      setPrice('');
      setSalePrice('');
      setCategory('Wallets');
      setStock('');
      setDescription('');
      setImageFile(null);
      setImagePreview('');
    }
  }, [productToEdit]);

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
    
    if (!productToEdit && !imageFile) {
      alert('Please select a product image');
      return;
    }
    
    onSave(formData, imageFile);
  };

  const categories = ['Wallets', 'Bags', 'Accessories'];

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
          {productToEdit ? `✏️ Edit: ${productToEdit.name}` : '➕ New Product'}
        </h3>
      </div>
      
      <div style={{ marginBottom: '14px' }}>
        <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
          Product Name {!productToEdit && '*'}
        </label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required={!productToEdit}
          style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none' }} 
        />
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
            Original (₹) {!productToEdit && '*'}
          </label>
          <input 
            type="number" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
            required={!productToEdit}
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none' }} 
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
            Sale (₹) {!productToEdit && '*'}
          </label>
          <input 
            type="number" 
            value={salePrice} 
            onChange={(e) => setSalePrice(e.target.value)} 
            required={!productToEdit}
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none' }} 
          />
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
            Category {!productToEdit && '*'}
          </label>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)} 
            required={!productToEdit}
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none', background: 'white' }}
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
            Stock {!productToEdit && '*'}
          </label>
          <input 
            type="number" 
            value={stock} 
            onChange={(e) => setStock(e.target.value)} 
            required={!productToEdit}
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', outline: 'none' }} 
          />
        </div>
      </div>
      
      <div style={{ marginBottom: '14px' }}>
        <label style={{ display: 'block', fontSize: '11px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
          Image {!productToEdit ? '*' : '(Optional)'}
        </label>
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleImageChange} 
          required={!productToEdit}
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
          Description {!productToEdit && '*'}
        </label>
        <textarea 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          required={!productToEdit}
          rows="2" 
          style={{ width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '13px', resize: 'vertical', outline: 'none' }} 
        />
      </div>
      
      <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
        <button 
          type="submit" 
          style={{ 
            flex: 1, 
            padding: '10px', 
            background: productToEdit ? '#3b82f6' : '#0f172a', 
            color: 'white', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: 'pointer', 
            fontWeight: 500, 
            fontSize: '13px'
          }}
        >
          {productToEdit ? 'Update' : 'Add Product'}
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

// Sidebar, Header, and ProductCard components remain the same...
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
        <Link to="/Dashboard_Shop" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', background: '#f1f5f9', color: '#1e293b', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
          <span style={{ fontSize: '16px' }}>🛍️</span> <span>Shop</span>
        </Link>
        <Link to="/Dashboard_Blog" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', color: '#475569', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
          <span style={{ fontSize: '16px' }}>📝</span> <span>Blog</span>
        </Link>
          <Link to="/Home_product" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 14px', color: '#475569', textDecoration: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 500 }}>
          <span style={{ fontSize: '16px' }}>📝</span> <span>Home_Products</span>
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

function Header() {
  return (
    <div style={{ background: 'white', padding: '12px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eef2f6' }}>
      <div>
        <span style={{ fontWeight: 600, color: '#1e293b', fontSize: '14px' }}>John Doe</span><br />
        <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 500 }}>Administrator</span>
      </div>
      <div>
        <button style={{ background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer', padding: '6px', borderRadius: '8px', color: '#64748b' }}>🔔</button>
        <button style={{ background: 'none', border: 'none', fontSize: '16px', cursor: 'pointer', padding: '6px', borderRadius: '8px', marginLeft: '6px', color: '#64748b' }}>⚙️</button>
      </div>
    </div>
  );
}

function ProductCard({ product, onEdit, onDelete }) {
  const imageUrl = product.image ? `http://localhost:5000${product.image}` : 'https://via.placeholder.com/300x300?text=No+Image';
  
  return (
    <div style={{ background: 'white', borderRadius: '14px', overflow: 'hidden', transition: 'all 0.2s', border: '1px solid #eef2f6' }}>
      <div style={{ width: '100%', height: '160px', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <img src={imageUrl} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => e.target.src = 'https://via.placeholder.com/300x300?text=No+Image'} />
      </div>
      <div style={{ padding: '14px' }}>
        <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#1e293b', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</h3>
        <div style={{ fontSize: '10px', color: '#64748b', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.3px', fontWeight: 600 }}>{product.category}</div>
        <div style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#1e293b' }}>₹{parseFloat(product.salePrice).toLocaleString()}</span>
          <span style={{ fontSize: '11px', color: '#94a3b8', textDecoration: 'line-through' }}>₹{parseFloat(product.price).toLocaleString()}</span>
          <span style={{ fontSize: '9px', background: '#fef9c3', color: '#854d0e', padding: '2px 6px', borderRadius: '12px', fontWeight: 600 }}>SALE</span>
        </div>
        <div style={{ marginBottom: '10px', fontSize: '11px', fontWeight: 500, color: product.stock < 10 ? '#dc2626' : '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span>📦</span> Stock: {product.stock}
        </div>
        <p style={{ color: '#64748b', fontSize: '11px', lineHeight: '1.4', marginBottom: '14px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{product.description}</p>
        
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