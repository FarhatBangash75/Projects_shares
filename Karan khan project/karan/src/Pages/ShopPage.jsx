import { useState, useMemo, useEffect, useCallback } from "react";
import ShopHero from "../Components/Shop/ShopHero";
import ShopToolbar from "../components/shop/ShopToolbar";
import ShopFilter, { PRICE_RANGES, SORT_OPTIONS } from "../Components/Shop/ShopFilters";
import ProductGrid from "../Components/Shop/ProductGrid";
import Pagination from "../Components/Shop/Pagination";

export default function ShopPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState(SORT_OPTIONS[0]);
  const [priceIdx, setPriceIdx] = useState(0);
  const [cols, setCols] = useState(4);
  const [perPage, setPerPage] = useState(12);
  const [page, setPage] = useState(1);
  const [activeCat, setActiveCat] = useState("UNCATEGORIZED");
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Fetch products function - can be called manually or automatically
  const fetchProducts = useCallback(async (showRefreshIndicator = false) => {
    if (showRefreshIndicator) setRefreshing(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/products', {
        cache: 'no-cache',
        headers: {
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache'
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      const formattedProducts = data.map(product => ({
        id: product.id,
        slug: product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        name: product.name,
        category: product.category,
        cat: product.category,
        image: product.image ? `http://localhost:5000${product.image}` : 'https://via.placeholder.com/400x340?text=No+Image',
        price: parseFloat(product.salePrice) || parseFloat(product.price),
        orig: parseFloat(product.price),
        img: product.image ? `http://localhost:5000${product.image}` : 'https://via.placeholder.com/400x340?text=No+Image',
        bullets: product.description ? [product.description.substring(0, 100)] : ["Premium quality product"],
        stock: product.stock
      }));
      
      setProducts(formattedProducts);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err.message);
    } finally {
      setLoading(false);
      if (showRefreshIndicator) setRefreshing(false);
    }
  }, []);

  // Initial fetch when component mounts
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Auto-refresh when tab becomes visible (user returns to shop page)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        console.log('Tab visible - refreshing products...');
        fetchProducts();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [fetchProducts]);

  // Auto-refresh every 30 seconds to keep data in sync
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Auto-refreshing products...');
      fetchProducts();
    }, 30000);
    
    return () => clearInterval(interval);
  }, [fetchProducts]);

  const handleCatChange = (cat) => { 
    setActiveCat(cat); 
    setPage(1); 
    setFiltersOpen(false); 
  };

  const handlePriceIdx = (i) => { 
    setPriceIdx(i); 
    setPage(1); 
    setFiltersOpen(false);
  };

  const filtered = useMemo(() => {
    const r = PRICE_RANGES[priceIdx];
    let list = products.filter(p => p.price >= r.min && p.price < r.max);
    
    if (activeCat !== "UNCATEGORIZED") {
      const c = activeCat[0] + activeCat.slice(1).toLowerCase();
      list = list.filter(p => p.cat === c);
    }
    
    if (sortBy === "Price: low to high") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "Price: high to low") list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "Newness") list = [...list].reverse();
    
    return list;
  }, [products, priceIdx, activeCat, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const FS = { fontFamily: "Arial, Helvetica, sans-serif" };

  const handleManualRefresh = () => {
    fetchProducts(true);
  };

  if (loading) {
    return (
      <div style={{ ...FS, minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: "40px",
            border: "3px solid #f3f3f3",
            borderTop: "3px solid #c41e3a",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto 20px"
          }} />
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ ...FS, minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
        <p style={{ color: "red", marginBottom: "10px" }}>Error loading products: {error}</p>
        <button 
          onClick={handleManualRefresh}
          style={{
            padding: "10px 20px",
            backgroundColor: "#000",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ ...FS, minHeight: "100vh", background: "#fff" }}>
      <ShopHero activeCategory={activeCat} setActiveCategory={handleCatChange} />

      <div style={{
        display: 'flex', gap: 8, flexWrap: 'wrap', margin: '16px 0',
        position: 'sticky', top: 80, zIndex: 10, paddingLeft: "10px",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {activeCat !== "UNCATEGORIZED" && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 4,
              background: '#f0f0f0', padding: '4px 8px', borderRadius: 16,
              fontSize: 12, fontWeight: 500
            }}>
              {activeCat}
              <button onClick={() => setActiveCat("UNCATEGORIZED")} style={{
                border: 'none', background: 'transparent', cursor: 'pointer', fontWeight: 700
              }}>×</button>
            </div>
          )}
          {priceIdx !== 0 && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 4,
              background: '#f0f0f0', padding: '4px 8px', borderRadius: 16,
              fontSize: 12, fontWeight: 500
            }}>
              {`${PRICE_RANGES[priceIdx].min} - ${PRICE_RANGES[priceIdx].max}`}
              <button onClick={() => setPriceIdx(0)} style={{
                border: 'none', background: 'transparent', cursor: 'pointer', fontWeight: 700
              }}>×</button>
            </div>
          )}
        </div>
        
        <div style={{ display: 'flex', gap: "10px", alignItems: "center" }}>
          {lastUpdated && (
            <span style={{ fontSize: "11px", color: "#999" }}>
              Updated: {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <button 
            onClick={handleManualRefresh} 
            disabled={refreshing}
            style={{
              padding: "6px 12px",
              backgroundColor: refreshing ? "#ccc" : "#c41e3a",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: refreshing ? "not-allowed" : "pointer",
              fontSize: "12px",
              display: "flex",
              alignItems: "center",
              gap: "5px"
            }}
          >
            {refreshing ? "⟳" : "🔄"} {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>

      <div className="sp-content px-4 sm:px-8 md:px-12 lg:px-16">
        <ShopToolbar
          cols={cols} setCols={setCols}
          perPage={perPage} setPerPage={setPerPage}
          filtersOpen={filtersOpen}
          toggleFilters={() => setFiltersOpen(f => !f)}
        />

        {filtersOpen && (
          <ShopFilter
            sortBy={sortBy} setSortBy={(s) => { setSortBy(s); setFiltersOpen(false); }}
            priceIdx={priceIdx} setPriceIdx={handlePriceIdx}
          />
        )}

        {paged.length === 0 ? (
          <div style={{ textAlign: "center", padding: "50px", color: "#999" }}>
            No products found. Check back later!
          </div>
        ) : (
          <ProductGrid
            products={paged.map(p => ({
              id: p.id,
              name: p.name,
              category: p.cat,
              image: p.img,
              originalPrice: p.orig,
              salePrice: p.price,
              bullets: p.bullets
            }))}
            cols={cols}
          />
        )}
        
        <Pagination page={page} totalPages={totalPages} setPage={setPage} />
      </div>
    </div>
  );
}