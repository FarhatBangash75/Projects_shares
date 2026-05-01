import { useState, useMemo, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

const API_URL = 'http://localhost:5000/api';
const BASE_URL = 'http://localhost:5000';
const PER_PAGE = 9;

// SVG Fallback Images
const NO_IMAGE_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='450' viewBox='0 0 600 450'%3E%3Crect width='600' height='450' fill='%23f0f0f0'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-size='16'%3ENo Image%3C/text%3E%3C/svg%3E";
const AVATAR_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23333'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='16'%3EA%3C/text%3E%3C/svg%3E";

// Category options for filtering
const CATEGORIES = ["ALL", "WALLETS", "BAGS", "ACCESSORIES"];
const SORT_OPTIONS = ["Newest", "Price: low to high", "Price: high to low", "Name: A-Z"];

// Hero Component with title size changed - removed red color
function BlogHero({ title, breadcrumb }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)',
      color: 'white',
      padding: '60px 20px',
      textAlign: 'center',
      marginTop: '30px'
    }}>
      <h1 style={{ fontSize: '36px', marginBottom: '10px', fontFamily: "'Cormorant Garamond', serif", color: 'white' }}>{title}</h1>
      <p style={{ color: '#aaa' }}>{breadcrumb}</p>
    </div>
  );
}

// Toolbar Component - removed red color
function BlogToolbar({ perPage, setPerPage, filtersOpen, toggleFilters }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
      paddingBottom: '16px',
      borderBottom: '1px solid #eee',
      flexWrap: 'wrap',
      gap: '12px'
    }}>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <button
          onClick={toggleFilters}
          style={{
            background: filtersOpen ? '#333' : '#f0f0f0',
            color: filtersOpen ? 'white' : '#333',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '20px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          {filtersOpen ? '✕ Close Filters' : '⚙️ Filter & Sort'}
        </button>
      </div>
      
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <span style={{ fontSize: '13px', color: '#666' }}>Show:</span>
        <select
          value={perPage}
          onChange={(e) => setPerPage(Number(e.target.value))}
          style={{
            padding: '6px 12px',
            border: '1px solid #ddd',
            borderRadius: '6px',
            background: 'white',
            cursor: 'pointer'
          }}
        >
          <option value={9}>9 per page</option>
          <option value={12}>12 per page</option>
          <option value={24}>24 per page</option>
          <option value={48}>48 per page</option>
        </select>
      </div>
    </div>
  );
}

// Filter Component - removed red color
function BlogFilter({ sortBy, setSortBy, activeCat, setActiveCat, priceRange, setPriceRange }) {
  return (
    <div style={{
      background: '#f9f9f9',
      padding: '20px',
      borderRadius: '12px',
      marginBottom: '24px'
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
        {/* Categories */}
        <div>
          <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600', color: '#333' }}>Categories</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                style={{
                  background: activeCat === cat ? '#333' : 'white',
                  color: activeCat === cat ? 'white' : '#666',
                  border: '1px solid #ddd',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  transition: 'all 0.3s'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Sort By */}
        <div>
          <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600', color: '#333' }}>Sort By</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {SORT_OPTIONS.map(option => (
              <button
                key={option}
                onClick={() => setSortBy(option)}
                style={{
                  background: sortBy === option ? '#333' : 'white',
                  color: sortBy === option ? 'white' : '#666',
                  border: '1px solid #ddd',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600', color: '#333' }}>Price Range</h4>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <input
              type="range"
              min="0"
              max="50000"
              value={priceRange}
              onChange={(e) => setPriceRange(parseInt(e.target.value))}
              style={{ flex: 1 }}
            />
            <span style={{ fontSize: '12px', color: '#666' }}>₹{priceRange.toLocaleString()}+</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Blog Post Card Component - removed red color
function BlogPostCard({ post }) {
  const [imgError, setImgError] = useState(false);
  
  const getImageUrl = () => {
    if (!post.image || imgError) return NO_IMAGE_SVG;
    if (post.image.startsWith('http')) return post.image;
    if (post.image.startsWith('/uploads/')) return `http://localhost:5000${post.image}`;
    return `http://localhost:5000/uploads/${post.image}`;
  };

  return (
    <Link to={`/product/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
    <article style={{
      background: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
      transition: 'transform 0.3s, box-shadow 0.3s',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.12)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
    }}>
      <div style={{ position: 'relative', height: '220px', overflow: 'hidden', background: '#f5f5f5' }}>
        <img 
          src={getImageUrl()}
          alt={post.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={() => setImgError(true)}
        />
        <div style={{
          position: 'absolute',
          top: '15px',
          left: '15px',
          background: '#333',
          color: 'white',
          textAlign: 'center',
          padding: '8px 12px',
          borderRadius: '8px',
          minWidth: '50px'
        }}>
          <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{post.day}</div>
          <div style={{ fontSize: '11px', textTransform: 'uppercase' }}>{post.month}</div>
        </div>
      </div>
      
      <div style={{ padding: '20px' }}>
        <div style={{ marginBottom: '12px' }}>
          {post.categories.slice(0, 2).map((cat, idx) => (
            <span key={idx} style={{
              display: 'inline-block',
              background: '#f0f0f0',
              color: '#666',
              fontSize: '10px',
              padding: '4px 8px',
              borderRadius: '4px',
              marginRight: '8px',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>
              {cat}
            </span>
          ))}
        </div>
        
        <h3 style={{ 
          fontSize: '18px', 
          marginBottom: '12px', 
          color: '#1a1a1a',
          fontFamily: "'Cormorant Garamond', serif",
          lineHeight: '1.4'
        }}>
          {post.title}
        </h3>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '12px',
          fontSize: '12px',
          color: '#888'
        }}>
          <img 
            src={AVATAR_SVG}
            alt={post.author}
            style={{ width: '24px', height: '24px', borderRadius: '50%' }}
          />
          <span>{post.author}</span>
          <span>•</span>
          <span>{post.readTime || '5 min read'}</span>
        </div>
        
        <p style={{ color: '#666', fontSize: '13px', lineHeight: '1.6', marginBottom: '15px', whiteSpace: 'pre-wrap', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden', textAlign: 'center' }}>
          {post.description}
        </p>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', justifyContent: 'center' }}>
          {post.salePrice ? (
            <>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#333' }}>
                ₹{post.salePrice.toLocaleString()}
              </span>
              <span style={{ fontSize: '12px', color: '#aaa', textDecoration: 'line-through' }}>
                ₹{post.price.toLocaleString()}
              </span>
            </>
          ) : post.price ? (
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#333' }}>
              ₹{post.price.toLocaleString()}
            </span>
          ) : null}
        </div>
        
        <span style={{
          display: 'inline-block',
          color: '#333',
          fontWeight: '600',
          fontSize: '13px',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginTop: '10px',
          textAlign: 'center',
          width: '100%'
        }}>
          View Details →
        </span>
      </div>
    </article>
    </Link>
  );
}

// Pagination Component - removed red color
function BlogPagination({ page, totalPages, setPage }) {
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (page <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (page >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = page - 1; i <= page + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      gap: '8px',
      marginTop: '40px',
      flexWrap: 'wrap'
    }}>
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        style={{
          padding: '8px 14px',
          backgroundColor: page === 1 ? '#e0e0e0' : '#333',
          color: page === 1 ? '#999' : 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: page === 1 ? 'not-allowed' : 'pointer',
          fontWeight: '500'
        }}
      >
        ← Previous
      </button>
      
      {getPageNumbers().map((p, idx) => (
        p === '...' ? (
          <span key={idx} style={{ padding: '8px 12px', color: '#999' }}>...</span>
        ) : (
          <button
            key={idx}
            onClick={() => setPage(p)}
            style={{
              padding: '8px 14px',
              backgroundColor: page === p ? '#333' : '#f0f0f0',
              color: page === p ? 'white' : '#333',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: page === p ? '600' : '400'
            }}
          >
            {p}
          </button>
        )
      ))}
      
      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages}
        style={{
          padding: '8px 14px',
          backgroundColor: page === totalPages ? '#e0e0e0' : '#333',
          color: page === totalPages ? '#999' : 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: page === totalPages ? 'not-allowed' : 'pointer',
          fontWeight: '500'
        }}
      >
        Next →
      </button>
    </div>
  );
}

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState(SORT_OPTIONS[0]);
  const [activeCat, setActiveCat] = useState("ALL");
  const [priceRange, setPriceRange] = useState(50000);
  const [perPage, setPerPage] = useState(9);
  const [page, setPage] = useState(1);

  // Fetch posts from API
  const fetchPosts = useCallback(async (showRefreshIndicator = false) => {
    if (showRefreshIndicator) setRefreshing(true);
    
    try {
      const response = await fetch(`${API_URL}/blog-datasss`, {
        cache: 'no-cache',
        headers: {
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache'
        }
      });
      
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const data = await response.json();
      const products = data.products || [];
      
      const formattedPosts = products.map(product => {
        let postDate = new Date(product.created_at);
        return {
          id: product.id,
          day: postDate.getDate(),
          month: postDate.toLocaleString('default', { month: 'short' }).toUpperCase(),
          image: product.image,
          categories: product.category ? [product.category.toUpperCase()] : ['PRODUCT'],
          title: product.name || 'Untitled',
          author: 'Admin',
          excerpt: product.description ? 
            (product.description.length > 120 ? product.description.substring(0, 120) + '...' : product.description) : 
            'No description available',
          description: product.description || 'No description available',
          slug: `product-${product.id}`,
          price: product.price,
          salePrice: product.salePrice,
          stock: product.stock,
          readTime: `${Math.ceil((product.description?.length || 100) / 500)} min read`
        };
      });
      
      setPosts(formattedPosts);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError(err.message);
    } finally {
      setLoading(false);
      if (showRefreshIndicator) setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Filter and sort posts
  const filtered = useMemo(() => {
    let list = [...posts];
    
    // Filter by category
    if (activeCat !== "ALL") {
      list = list.filter(p => p.categories.includes(activeCat));
    }
    
    // Filter by price (if applicable)
    if (priceRange < 50000) {
      list = list.filter(p => (p.salePrice || p.price) <= priceRange);
    }
    
    // Sort
    if (sortBy === "Newest") list = list.sort((a, b) => b.id - a.id);
    if (sortBy === "Price: low to high") list = list.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
    if (sortBy === "Price: high to low") list = list.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
    if (sortBy === "Name: A-Z") list = list.sort((a, b) => a.title.localeCompare(b.title));
    
    return list;
  }, [posts, activeCat, sortBy, priceRange]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pagedPosts = filtered.slice((page - 1) * perPage, page * perPage);

  const handleManualRefresh = () => fetchPosts(true);

  if (loading) {
    return (
      <div>
        <BlogHero title="Blog" breadcrumb="Blog" />
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #f3f3f3',
            borderTop: '3px solid #333',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }} />
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
          <p>Loading blog posts...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <BlogHero title="Blog" breadcrumb="Blog"  />
        <div style={{ textAlign: 'center', padding: '10px',  }}>
          <h3>Error: {error}</h3>
          <button 
            onClick={handleManualRefresh}
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              backgroundColor: '#333',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'DM Sans', Arial, Helvetica, sans-serif", minHeight: '100vh', background: '#fff' }}>
      <BlogHero title="Blog" breadcrumb="Blog" />

      <div className="sp-content px-4 sm:px-8 md:px-12 lg:px-16" style={{ maxWidth: 1400, margin: '0 auto', padding: '44px 20px 60px' }}>
        {/* Active Filters Display */}
        <div style={{
          display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '20px',
          alignItems: 'center', justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {activeCat !== "ALL" && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 4,
                background: '#f0f0f0', padding: '4px 8px', borderRadius: 16,
                fontSize: 12, fontWeight: 500
              }}>
                {activeCat}
                <button onClick={() => setActiveCat("ALL")} style={{
                  border: 'none', background: 'transparent', cursor: 'pointer', fontWeight: 700
                }}>×</button>
              </div>
            )}
            {priceRange < 50000 && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 4,
                background: '#f0f0f0', padding: '4px 8px', borderRadius: 16,
                fontSize: 12, fontWeight: 500
              }}>
                Up to ₹{priceRange.toLocaleString()}
                <button onClick={() => setPriceRange(50000)} style={{
                  border: 'none', background: 'transparent', cursor: 'pointer', fontWeight: 700
                }}>×</button>
              </div>
            )}
          </div>
          
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {lastUpdated && (
              <span style={{ fontSize: '11px', color: '#999' }}>
                Updated: {lastUpdated.toLocaleTimeString()}
              </span>
            )}
            <button 
              onClick={handleManualRefresh} 
              disabled={refreshing}
              style={{
                padding: "6px 12px",
                backgroundColor: refreshing ? "#ccc" : "#333",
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

        <BlogToolbar
          perPage={perPage}
          setPerPage={setPerPage}
          filtersOpen={filtersOpen}
          toggleFilters={() => setFiltersOpen(f => !f)}
        />

        {filtersOpen && (
          <BlogFilter
            sortBy={sortBy}
            setSortBy={setSortBy}
            activeCat={activeCat}
            setActiveCat={setActiveCat}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
          />
        )}

        {pagedPosts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>No blog posts found</h3>
            <p>Check back later for new content!</p>
          </div>
        ) : (
          <>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
              gap: '30px',
              marginBottom: '40px'
            }}>
              {pagedPosts.map((post) => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>
            
            {totalPages > 1 && (
              <BlogPagination page={page} totalPages={totalPages} setPage={setPage} />
            )}
          </>
        )}
      </div>
    </div>
  );
}