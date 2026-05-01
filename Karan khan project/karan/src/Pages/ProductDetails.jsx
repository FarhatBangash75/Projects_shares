import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import RelatedProductCard from '../Components/ProductDetails.jsx/RelatedProduct';
import {
  Heart, ShoppingCart, Share2, Facebook, Mail, MessageCircle,
  ChevronLeft, ChevronRight, Search, User, Menu, X,
  Star, Check, Minus, Plus, ZoomIn, Phone, Instagram
} from 'lucide-react';
import { useCart } from '../Context/CartContext';
import { useCompare } from '../Context/CompareContext';
import { useWishlist } from '../Context/WishListContext';

const PRODUCT = {
  id: 1,
  name: 'Classic Brown Leather Slide – Premium Comfort & Style',
  sku: 'N/A',
  category: 'Footwear',
  originalPrice: 5000,
  salePrice: 4500,
  discount: 10,
  sizes: [39, 40, 41, 42, 43, 44, 45],
  tags: ['#CasualWear', '#ComfortAndStyle', '#ElegantSlides', '#Handcrafted', '#LeatherSandals', '#LuxuryShoes', '#MensFashion', '#PakistaniFootwear', '#SlideSandals', '#SummerFootwear'],
  bullets: [
    'Premium brown leather dual-strap slide.',
    'Soft cushioned footbed for superior comfort.',
    'Durable rubber sole with excellent grip.',
    'Stylish and easy slip-on design for daily wear.',
    'Perfect for casual, semi-formal, and traditional outfits.',
  ],
  description: `Experience unmatched comfort and timeless style with these Classic Brown Leather Slide. Crafted from high-quality leather, these slip-on sandals offer a perfect blend of luxury and practicality. The dual-strap design provides a snug fit, while the soft cushioned insole ensures all-day comfort.\n\nThe durable black rubber outsole offers excellent grip and stability, making them perfect for casual wear, summer outings, and everyday use. Whether paired with jeans, shorts, or traditional attire, these sandals add an effortless touch of sophistication and elegance to your look.`,
  images: [
    'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop',
    'https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=600&h=600&fit=crop',
  ],
};

const RELATED = [
  { id: 2, name: 'K. By Karan Khan Dual-Tone Suede & Leather Monk Strap Shoe', category: 'Footwear', original: 11000, sale: 9900, discount: 10, img: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=300&h=300&fit=crop' },
  { id: 3, name: 'Panjadara by Karan Khan – Traditional White Leather Panjadara', category: 'Footwear', original: 6000, sale: 5400, discount: 10, img: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=300&h=300&fit=crop' },
  { id: 4, name: 'Premium Brown Leather Loafers – Elegant & Stylish', category: 'Footwear', original: 11000, sale: 9900, discount: 10, img: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=300&h=300&fit=crop' },
  { id: 5, name: 'Premium Brown Leather Peshawari Chappal – Handcrafted Elegance', category: 'Footwear', original: 8000, sale: 7200, discount: 10, img: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=300&h=300&fit=crop' },
];

const CATEGORIES_FOOTER = ['Apparel', 'Footwear', 'Mufflers', 'Shawls', 'Waistcoats', 'Wallets'];
const QUICK_LINKS = ['Privacy Policy', 'Returns', 'Terms & Conditions', 'Contact Us', 'About Us', 'Blog'];

function StarRating({ value = 0, onChange, readonly = false }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(n => (
        <button key={n} type="button"
          className={`text-lg transition-colors ${readonly ? 'cursor-default' : 'cursor-pointer'} ${(hovered || value) >= n ? 'text-yellow-400' : 'text-gray-300'}`}
          onMouseEnter={() => !readonly && setHovered(n)}
          onMouseLeave={() => !readonly && setHovered(0)}
          onClick={() => !readonly && onChange && onChange(n)}>
          ★
        </button>
      ))}
    </div>
  );
}


function Toast({ msg, onClose }) {
  return (
    <div className="fixed top-20 right-4 z-[9999] bg-green-600 text-white px-5 py-3 rounded shadow-xl flex items-center gap-3 text-sm font-medium animate-bounce">
      <Check size={16} /> {msg}
      <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100"><X size={14} /></button>
    </div>
  );
}

export default function ProductDetails() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [wishlist, setWishlist] = useState(false);
  const [compareList, setCompareList] = useState(false);
  const [toast, setToast] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [showZoom, setShowZoom] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL CATEGORIES');

  // Review form
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewName, setReviewName] = useState('');
  const [reviewEmail, setReviewEmail] = useState('');
  const [saveInfo, setSaveInfo] = useState(false);
  const [reviews, setReviews] = useState([]);
 
  const { addItem, items, count, total } = useCart();
  const {addWishlist} = useWishlist()
  const { addCompare } = useCompare()

  // Fetch product based on slug
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('🔍 Looking for product with slug:', slug);
        
        let foundProduct = null;
        
        // Try to fetch from home-products first
        try {
          console.log('📡 Fetching from /api/home-products');
          const response = await fetch('http://localhost:5000/api/home-products');
          const data = await response.json();
          console.log('📦 Home-products data:', data);
          
          if (data.success && data.data) {
            const product = data.data.find(p => {
              const productSlug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
              console.log(`  Comparing: "${productSlug}" === "${slug}" ?`, productSlug === slug);
              return productSlug === slug || p.id.toString() === slug;
            });
            if (product) {
              console.log('✅ Found product in home-products:', product);
              foundProduct = product;
            }
          }
        } catch (homeErr) {
          console.log('⚠️ home-products endpoint not available, trying /api/products');
        }
        
        // If not found in home-products, try /api/products
        if (!foundProduct) {
          try {
            console.log('📡 Fetching from /api/products');
            const response = await fetch('http://localhost:5000/api/products');
            const data = await response.json();
            console.log('📦 Products data:', data);
            
            if (Array.isArray(data)) {
              const product = data.find(p => {
                const productSlug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                console.log(`  Comparing: "${productSlug}" === "${slug}" ?`, productSlug === slug);
                return productSlug === slug || p.id.toString() === slug;
              });
              if (product) {
                console.log('✅ Found product in /api/products:', product);
                foundProduct = product;
              }
            }
          } catch (productsErr) {
            console.log('❌ Error fetching from /api/products:', productsErr);
          }
        }
        
        // If not found, try /api/blog-datasss (for blog posts)
        if (!foundProduct) {
          try {
            console.log('📡 Fetching from /api/blog-datasss');
            const response = await fetch('http://localhost:5000/api/blog-datasss');
            const data = await response.json();
            console.log('📦 Blog data:', data);
            
            const blogsArray = data.products || data.data || data || [];
            if (Array.isArray(blogsArray)) {
              const product = blogsArray.find(p => {
                const productSlug = `product-${p.id}`;
                console.log(`  Comparing blog: "${productSlug}" === "${slug}" ?`, productSlug === slug);
                return productSlug === slug || p.id.toString() === slug;
              });
              if (product) {
                console.log('✅ Found product in /api/blog-datasss:', product);
                foundProduct = product;
              }
            }
          } catch (blogErr) {
            console.log('❌ Error fetching from /api/blog-datasss:', blogErr);
          }
        }
        
        if (foundProduct) {
          // Transform product data
          let productImages = [];
          
          // Handle images - check all possible formats
          if (foundProduct.image_base64) {
            // image_base64 is already in data URL format from API conversion
            productImages = [foundProduct.image_base64];
          } else if (foundProduct.image_url) {
            // Use image_url if available
            productImages = [foundProduct.image_url];
          } else if (foundProduct.image) {
            // Server-side image path
            productImages = [`http://localhost:5000${foundProduct.image}`];
          } else {
            // Fallback to placeholder
            productImages = ['https://via.placeholder.com/600x600?text=No+Image'];
          }
          
          const transformedProduct = {
            id: foundProduct.id,
            slug: foundProduct.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
            name: foundProduct.name,
            sku: foundProduct.sku || 'N/A',
            category: foundProduct.category,
            originalPrice: parseFloat(foundProduct.price) || 0,
            salePrice: parseFloat(foundProduct.sale_price) || parseFloat(foundProduct.salePrice) || parseFloat(foundProduct.price) || 0,
            discount: foundProduct.discount || 10,
            sizes: [39, 40, 41, 42, 43, 44, 45], // Default sizes - can be customized from API
            tags: foundProduct.tags ? (typeof foundProduct.tags === 'string' ? foundProduct.tags.split(',') : foundProduct.tags) : ['#Premium', '#Handcrafted'],
            bullets: foundProduct.description ? foundProduct.description.split(/[\n.]+/).filter(b => b.trim().length > 10) : ["Premium quality product"],
            description: foundProduct.description || "High-quality product with premium craftsmanship.",
            images: productImages
          };
          console.log('✅ Product transformed:', transformedProduct);
          setProduct(transformedProduct);
        } else {
          console.log('❌ Product not found');
          setError('Product not found');
        }
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  // Use fetched product or fallback PRODUCT
  const displayProduct = product ? {
    ...product,
    images: Array.isArray(product.images) && product.images.length > 0 
      ? product.images 
      : ['https://via.placeholder.com/600x600?text=No+Image']
  } : {
    ...PRODUCT,
    images: PRODUCT.images || ['https://via.placeholder.com/600x600?text=No+Image']
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddWishlist=(e,product)=>{
    e.preventDefault();
    e.stopPropagation();
    console.log("This is wishlist",product)
    if(!product) return;
    addWishlist(product)
  }

const handleAddCompare=(e)=>{
  e.preventDefault();
  e.stopPropagation();
  console.log("Thisi is compare page")
  if(!product) return;
  addCompare(product)
}

const handleAddCart = (e) => {
  e.preventDefault();
  e.stopPropagation();

  console.log("Add to cart clicked", product);

  if (!product) return;

  addItem({
    id: product.id || product.slug,
    name: product.name,
    image: product.image,
    price: product.salePrice ?? product.price ?? 0,
  }, 1);
};
  const handleWhatsApp = () => {
    if (!selectedSize) { showToast('Please select a size first!'); return; }
    const msg = encodeURIComponent(`Hi! I want to order:\n${displayProduct.name}\nSize: ${selectedSize}\nQty: ${qty}\nPrice: Rs ${displayProduct.salePrice * qty}`);
    window.open(`https://wa.me/923001234567?text=${msg}`, '_blank');
  };

  const handleImgMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
    setShowZoom(true);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewRating) { showToast('Please select a rating!'); return; }
    if (!reviewText.trim()) { showToast('Please write your review!'); return; }
    setReviews([...reviews, { name: reviewName || 'Anonymous', rating: reviewRating, text: reviewText, date: new Date().toLocaleDateString() }]);
    setReviewRating(0); setReviewText(''); setReviewName(''); setReviewEmail('');
    showToast('Review submitted successfully!');
  };

  const navLinks = ['HOME', 'SHOP', 'BLOG', 'ABOUT US', 'CONTACT US'];

  return (
    <div className="min-h-screen bg-white text-gray-800" style={{ fontFamily: "'Roboto', sans-serif" }}>
      {toast && <Toast msg={toast} onClose={() => setToast(null)} />}
      {loading && (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
            <p>Loading product...</p>
          </div>
        </div>
      )}
      {error && (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-red-600 text-lg mb-4">Error: {error}</p>
            <a href="/shop" className="text-blue-600 hover:text-blue-800">Back to Shop</a>
          </div>
        </div>
      )}
      {displayProduct && !loading && !error && (
      <main className="max-w-7xl mx-auto px-4 py-5">

        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
          <a href="/" className="hover:text-red-600 transition-colors">Home</a>
          <span>/</span>
          <a href="/shop" className="hover:text-red-600 transition-colors">{displayProduct.category}</a>
          <span>/</span>
          <span className="text-gray-800 font-medium truncate">{displayProduct.name}</span>
        </div>
        <div className="flex items-center gap-2 mb-5">
          <button className="p-1.5 border border-gray-300 rounded hover:bg-gray-100 transition-colors"><ChevronLeft size={14} /></button>
          <div className="flex gap-1">
            <div className="w-5 h-5 bg-gray-200 rounded-sm"></div>
            <div className="w-5 h-5 bg-gray-200 rounded-sm"></div>
          </div>
          <button className="p-1.5 border border-gray-300 rounded hover:bg-gray-100 transition-colors"><ChevronRight size={14} /></button>
        </div>

        <div className="flex gap-6 flex-col lg:flex-row">

          <div className="flex gap-3 lg:w-[480px] flex-shrink-0">
            <div className="hidden sm:flex flex-col gap-2 w-16 flex-shrink-0">
              {displayProduct.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  className={`w-16 h-16 border-2 rounded overflow-hidden transition-all ${activeImg === i ? 'border-gray-800' : 'border-gray-200 hover:border-gray-400'}`}>
                  <img 
                    src={img} 
                    alt={`thumb-${i}`} 
                    className="w-full h-full object-cover" 
                    onError={(e) => e.target.src = 'https://via.placeholder.com/600x600?text=No+Image'}
                  />
                </button>
              ))}
              {/* Arrow controls */}
              <button onClick={() => setActiveImg(p => Math.max(0, p - 1))} className="w-16 h-7 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50 transition-colors mt-1">
                <ChevronLeft size={14} />
              </button>
              <button onClick={() => setActiveImg(p => Math.min(displayProduct.images.length - 1, p + 1))} className="w-16 h-7 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50 transition-colors">
                <ChevronRight size={14} />
              </button>
            </div>

            {/* Main image */}
            <div className="flex-1 relative">
              {/* Discount badge */}
              <div className="absolute top-3 left-3 z-10 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                -{displayProduct.discount}%
              </div>
              {/* Zoom icon */}
              <button onClick={() => setZoom(!zoom)}
                className="absolute bottom-3 right-3 z-10 bg-white border border-gray-300 p-2 rounded shadow hover:bg-gray-50 transition-colors">
                <ZoomIn size={16} className="text-gray-700" />
              </button>
              <div className="relative overflow-hidden rounded border border-gray-200 cursor-crosshair bg-gray-50"
                onMouseMove={handleImgMouseMove}
                onMouseLeave={() => setShowZoom(false)}>
                <img src={displayProduct.images[activeImg]} alt={displayProduct.name}
                  className="w-full aspect-square object-cover"
                  style={{ display: 'block' }}
                  onError={(e) => e.target.src = 'https://via.placeholder.com/600x600?text=No+Image'}
                />
                {/* Zoom overlay */}
                {showZoom && (
                  <div className="absolute inset-0 pointer-events-none hidden lg:block"
                    style={{
                      backgroundImage: `url(${displayProduct.images[activeImg]})`,
                      backgroundSize: '250%',
                      backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                    }} />
                )}
              </div>

              {/* Mobile thumbnails */}
              <div className="flex gap-2 mt-3 sm:hidden overflow-x-auto pb-1">
                {displayProduct.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    className={`w-16 h-16 border-2 rounded overflow-hidden flex-shrink-0 transition-all ${activeImg === i ? 'border-gray-800' : 'border-gray-200'}`}>
                    <img 
                      src={img} 
                      alt={`t${i}`} 
                      className="w-full h-full object-cover"
                      onError={(e) => e.target.src = 'https://via.placeholder.com/600x600?text=No+Image'}
                    />
                  </button>
                ))}
              </div>

              {/* Mobile arrow nav */}
              <div className="flex gap-2 mt-2 sm:hidden">
                <button onClick={() => setActiveImg(p => Math.max(0, p - 1))} className="flex-1 py-2 flex items-center justify-center border border-gray-200 rounded text-xs hover:bg-gray-50 transition-colors">
                  <ChevronLeft size={14} /> Prev
                </button>
                <button onClick={() => setActiveImg(p => Math.min(displayProduct.images.length - 1, p + 1))} className="flex-1 py-2 flex items-center justify-center border border-gray-200 rounded text-xs hover:bg-gray-50 transition-colors">
                  Next <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            {/* Title */}
            <h1 className="text-2xl font-bold text-gray-900 leading-tight mb-3" style={{ fontFamily: "'Raleway', sans-serif" }}>
              {displayProduct.name}
            </h1>

            {/* Price */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-base text-gray-400 line-through font-medium">Rs {displayProduct.originalPrice.toLocaleString()}</span>
              <span className="text-2xl font-bold text-red-600">Rs {displayProduct.salePrice.toLocaleString()}</span>
            </div>

            {/* Bullets */}
            <ul className="mb-5 space-y-1.5">
              {displayProduct.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-gray-400 mt-0.5 flex-shrink-0">•</span>
                  {b}
                </li>
              ))}
            </ul>

            {/* Size selector */}
            <div className="mb-5">
              <div className="text-sm font-semibold text-gray-700 mb-2">
                Size: {selectedSize && <span className="text-gray-900">{selectedSize}</span>}
              </div>
              <div className="flex flex-wrap gap-2">
                {displayProduct.sizes.map(size => (
                  <button key={size} onClick={() => setSelectedSize(size === selectedSize ? null : size)}
                    className={`w-11 h-11 border-2 text-sm font-semibold rounded transition-all
                      ${selectedSize === size
                        ? 'border-gray-800 bg-gray-800 text-white'
                        : 'border-gray-300 text-gray-700 hover:border-gray-600'}`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty + CTA buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {/* Quantity */}
              <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-9 h-11 flex items-center justify-center text-gray-700 hover:text-white hover:bg-red-600 transition-colors font-bold text-lg">
                  -
                </button>
                <span className="w-12 h-11 flex items-center justify-center text-sm font-semibold border-x border-gray-300">
                  {qty}
                </span>
                <button onClick={() => setQty(q => q + 1)}
                  className="w-9 h-11 flex items-center justify-center text-gray-700 hover:text-white hover:bg-red-600 transition-colors font-bold text-lg">
                  +
                </button>
              </div>

              {/* Add to Cart */}
              <button onClick={() => addItem({ 
                  id: displayProduct.id, 
                  name: displayProduct.name, 
                  salePrice: displayProduct.salePrice, 
                  image: displayProduct.images[0],
                  size: selectedSize || 'N/A'
              }, qty)}  className='flex-1 sm:flex-none px-5 h-11 bg-red-600 hover:bg-red-800 text-white text-sm font-bold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2 ' >
                  <ShoppingCart size={16} /> ADD TO CART
              </button>

              {/* WhatsApp */}
              <button onClick={handleWhatsApp}
                className="flex-1 sm:flex-none px-5 h-11 bg-gray-800 hover:bg-gray-900 text-white text-sm font-bold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2">
                <MessageCircle size={16} /> ORDER VIA WHATSAPP
              </button>
            </div>

            {/* Compare + Wishlist */}
            <div className="flex items-center gap-5 mb-5 text-sm">
              <button onClick={() => { handleAddCompare(displayProduct); showToast(compareList ? 'Removed from compare' : 'Added to compare!'); }}
                className={`flex items-center gap-1.5 transition-colors ${compareList ? 'text-red-600' : 'text-gray-600 hover:text-gray-900'}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10m-6 10V4M6 20v-6"/></svg>
                Compare
              </button>
              <button onClick={() => { handleAddWishlist(displayProduct); showToast(wishlist ? 'Removed from wishlist' : 'Added to wishlist!'); }}
                className={`flex items-center gap-1.5 transition-colors ${wishlist ? 'text-red-500' : 'text-gray-600 hover:text-gray-900'}`}>
                <Heart size={14} fill={wishlist ? 'currentColor' : 'none'} />
                Add to wishlist
              </button>
            </div>

            {/* Meta info */}
            <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
              <div className="flex gap-2">
                <span className="font-semibold text-gray-800 w-20 flex-shrink-0">SKU:</span>
                <span className="text-gray-600">{displayProduct.sku}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold text-gray-800 w-20 flex-shrink-0">Category:</span>
                <a href={`/category/${displayProduct.category}`} className="text-gray-600 hover:text-red-600 transition-colors">{displayProduct.category}</a>
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="font-semibold text-gray-800 w-20 flex-shrink-0">Tags:</span>
                <div className="flex flex-wrap gap-1.5">
                  {displayProduct.tags.map((tag, i) => (
                    <a key={i} href="#" className="text-gray-500 hover:text-red-600 text-xs transition-colors">{tag}{i < displayProduct.tags.length - 1 ? ',' : ''}</a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <span className="font-semibold text-gray-800 text-sm">Share:</span>
                {[
                  { icon: <Facebook size={16} />, href: '#', color: 'hover:text-blue-700' },
                  { icon: <Mail size={16} />, href: '#', color: 'hover:text-gray-700' },
                  { icon: <MessageCircle size={16} />, href: '#', color: 'hover:text-green-600' },
                ].map((s, i) => (
                  <a key={i} href={s.href} className={`text-gray-500 transition-colors ${s.color}`}>{s.icon}</a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border border-gray-200 rounded">
          {/* Tab headers */}
          <div className="flex border-b border-gray-200">
            {[
              { id: 'description', label: 'DESCRIPTION' },
              { id: 'additional', label: 'ADDITIONAL INFORMATION' },
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'border-red-600 text-gray-900'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-6">
            {activeTab === 'description' && (
              <div>
                <h3 className="text-base font-bold text-red-600 mb-4">Description</h3>
                {displayProduct.description.split('\n\n').map((para, i) => (
                  <p key={i} className="text-sm text-gray-700 leading-relaxed mb-3 last:mb-0">{para}</p>
                ))}
              </div>
            )}
            {activeTab === 'additional' && (
              <div>
                <h3 className="text-base font-bold text-gray-800 mb-4">Additional Information</h3>
                <table className="text-sm border-collapse w-full max-w-md">
                  <tbody>
                    {[
                      ['Material', 'Premium Leather'],
                      ['Sole', 'Rubber'],
                      ['Closure', 'Slip-On'],
                      ['Style', 'Casual / Semi-Formal'],
                      ['Origin', 'Pakistan'],
                    ].map(([k, v]) => (
                      <tr key={k} className="border-b border-gray-100">
                        <td className="py-2.5 pr-8 font-semibold text-gray-800 w-40">{k}</td>
                        <td className="py-2.5 text-gray-600">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
             {/* review e]sections */}
        <div className="mt-6 border border-gray-200 rounded p-6">
          <h3 className="text-base font-bold text-gray-800 mb-1">Reviews</h3>

          {reviews.length === 0 && activeTab !== 'review' && (
            <p className="text-sm text-gray-500 mb-6">There are no reviews yet.</p>
          )}

          {reviews.length > 0 && (
            <div className="mb-6 space-y-4">
              {reviews.map((r, i) => (
                <div key={i} className="border-b border-gray-100 pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-600">
                      {r.name[0].toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-800">{r.name}</div>
                      <div className="text-xs text-gray-400">{r.date}</div>
                    </div>
                    <div className="ml-auto">
                      <StarRating value={r.rating} readonly />
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          )}

          {/* Review form */}
          <div className="mt-4">
            <h4 className="text-sm font-bold text-gray-800 mb-1">
              Be the first to review "{displayProduct.name}"
            </h4>
            <p className="text-xs text-gray-500 mb-4">Your email address will not be published. Required fields are marked *</p>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Your rating <span className="text-red-500">*</span>
                </label>
                <StarRating value={reviewRating} onChange={setReviewRating} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Your review <span className="text-red-500">*</span>
                </label>
                <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} rows={5} required
                  className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm outline-none resize-y focus:border-gray-500 transition-colors" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Name <span className="text-red-500">*</span></label>
                  <input type="text" value={reviewName} onChange={e => setReviewName(e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm outline-none focus:border-gray-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email <span className="text-red-500">*</span></label>
                  <input type="email" value={reviewEmail} onChange={e => setReviewEmail(e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm outline-none focus:border-gray-500 transition-colors" />
                </div>
              </div>

              <label className="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" checked={saveInfo} onChange={e => setSaveInfo(e.target.checked)}
                  className="mt-0.5 accent-gray-700" />
                <span className="text-xs text-gray-600">Save my name, email, and website in this browser for the next time I comment.</span>
              </label>

              <button type="submit"
                className="px-8 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-bold uppercase tracking-wider rounded transition-colors">
                SUBMIT
              </button>
            </form>
          </div>
        </div>

        {/* related products */}
        <div className="mt-10">
          <h2 className="text-lg font-bold text-gray-900 mb-5" style={{ fontFamily: "'Raleway', sans-serif" }}>Related products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {RELATED.map(p => (
              <RelatedProductCard key={p.id} product={p}  />
            ))}
          </div>
          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-5">
            <div className="w-2.5 h-2.5 rounded-full bg-gray-800"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>
          </div>
        </div>
      </main>
      )}
    </div>
  );
}



