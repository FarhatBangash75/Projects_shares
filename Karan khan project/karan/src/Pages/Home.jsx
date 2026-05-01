import { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import HeroBanner from "../Components/home/HeroBanner";
import { ProductSection } from "../Components/home/ProductSection";

const API_BASE_URL = 'http://localhost:5000/api';

export default function Home() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();

  // Helper: Transform raw API data to UI-friendly format
  const transformProducts = (products) => {
    return products.map(product => {
      let discount = null;
      if (product.sale_price && product.sale_price < product.price) {
        const discountPercent = Math.round(((product.price - product.sale_price) / product.price) * 100);
        discount = `-${discountPercent}%`;
      }

      const bullets = product.description 
        ? product.description.split(/[\n.]+/).filter(b => b.trim().length > 10)
        : ["Premium quality product"];

      return {
        id: product.id,
        slug: product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        name: product.name,
        category: product.category,
        image: product.image_base64 || product.image_url || null,
        originalPrice: parseFloat(product.price),
        salePrice: product.sale_price ? parseFloat(product.sale_price) : parseFloat(product.price),
        discount: discount,
        bullets: bullets.length > 0 ? bullets : [product.description]
      };
    });
  };

  const fetchAllProducts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/home-products`);
      if (response.data.success && response.data.data) {
        setAllProducts(response.data.data);
      } else {
        setError('No products found in database');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Organize categories efficiently
  const categorizedData = useMemo(() => {
    const categories = ['Accessories', 'Bags', 'Footwear', 'Mufflers', 'Shawls', 'Wallets'];
    return categories.reduce((acc, cat) => {
      const filtered = allProducts.filter(p => p.category === cat);
      if (filtered.length > 0) acc[cat] = transformProducts(filtered);
      return acc;
    }, {});
  }, [allProducts]);

  useEffect(() => {
    fetchAllProducts();
    
    // Refresh handlers
    const refreshData = () => fetchAllProducts();
    window.addEventListener('storage', refreshData);
    document.addEventListener('visibilitychange', () => !document.hidden && refreshData());

    return () => {
      window.removeEventListener('storage', refreshData);
      document.removeEventListener('visibilitychange', refreshData);
    };
  }, [fetchAllProducts, location.pathname]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorView error={error} retry={fetchAllProducts} />;

  return (
    <div className="home-container">
      <HeroBanner />
      {Object.entries(categorizedData).map(([title, items]) => (
        <ProductSection key={title} title={title.toUpperCase()} products={items} />
      ))}
      {Object.keys(categorizedData).length === 0 && (
        <EmptyState retry={fetchAllProducts} />
      )}
    </div>
  );
}

// Clean Sub-components for professional UI
const LoadingSpinner = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', flexDirection: 'column', gap: '15px' }}>
    <div className="spinner" style={{ width: '40px', height: '40px', border: '3px solid #f3f3f3', borderTop: '3px solid #c41e3a', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
    <p style={{ color: '#666', fontWeight: '500' }}>Fetching latest collection...</p>
  </div>
);

const ErrorView = ({ error, retry }) => (
  <div style={{ padding: '100px 20px', textAlign: 'center' }}>
    <h3 style={{ color: '#c41e3a', marginBottom: '10px' }}>Unable to load products</h3>
    <p style={{ color: '#666', marginBottom: '20px' }}>{error}</p>
    <button onClick={retry} style={{ padding: '10px 25px', backgroundColor: '#c41e3a', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Retry Connection</button>
  </div>
);

const EmptyState = ({ retry }) => (
  <div style={{ textAlign: 'center', padding: '80px 20px' }}>
    <h3 style={{ fontWeight: '300', fontSize: '24px' }}>Our collection is currently being updated.</h3>
    <button onClick={retry} style={{ marginTop: '15px', background: 'none', border: '1px solid #ccc', padding: '8px 20px', cursor: 'pointer' }}>Refresh Gallery</button>
  </div>
);