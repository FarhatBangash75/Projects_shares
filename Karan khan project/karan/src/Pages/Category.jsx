import { useState, useMemo } from "react";
import ShopHero from "../Components/Shop/ShopHero";
import ShopToolbar from "../components/shop/ShopToolbar";
import ShopFilter, { PRICE_RANGES, SORT_OPTIONS } from "../Components/Shop/ShopFilters";
import ProductGrid from "../Components/Shop/ProductGrid";
import Pagination from "../Components/Shop/Pagination";
import { useParams } from "react-router-dom";

const ALL_PRODUCTS = [
  { id:1,  name:"Bold Red Leather Bi-Fold Wallet for Men", cat:"Wallets", price:1800, orig:2000, img:"https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=340&fit=crop", bullets:["Genuine leather bi-fold design","Multiple card slots"] },
  { id:2,  name:"Classic Black Leather Bi-Fold Wallet for Men", cat:"Wallets", price:1800, orig:2000, img:"https://images.unsplash.com/photo-1606503153255-59d8b8b82176?w=400&h=340&fit=crop", bullets:["Slim profile design","RFID blocking technology"] },
  { id:3,  name:"Classic Brown Leather Wallet", cat:"Wallets", price:1800, orig:2000, img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=340&fit=crop", bullets:["Hand-stitched detailing","Premium tan leather"] },
  { id:4,  name:"Elegant Black Leather Wallet", cat:"Wallets", price:1800, orig:2000, img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=340&fit=crop", bullets:["Sleek black genuine leather finish","Secure snap-button closure"] },
  { id:5,  name:"Classic Tan Leather Wallet for Men", cat:"Wallets", price:1800, orig:2000, img:"https://images.unsplash.com/photo-1546938576-6e6a64f317cc?w=400&h=340&fit=crop", bullets:["Full-grain tan leather","6 card slots"] },
  { id:6,  name:"K. By Karan Khan – Handwoven Woolen Shawl (Brown)", cat:"Shawls", price:2700, orig:3000, img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=340&fit=crop", bullets:["100% natural wool","Handwoven by artisans"] },
  { id:7,  name:"K. By Karan Khan – Handwoven Woolen Shawl (Cream)", cat:"Shawls", price:2700, orig:3000, img:"https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400&h=340&fit=crop", bullets:["Cream natural tone","Extra soft weave"] },
  { id:8,  name:"K. By Karan Khan – Handwoven Woolen Shawl (Grey)", cat:"Shawls", price:2700, orig:3000, img:"https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=400&h=340&fit=crop", bullets:["Charcoal grey tone","Reversible design"] },
  { id:9,  name:"Premium Wool Muffler – Classic Stripe", cat:"Mufflers", price:1440, orig:1600, img:"https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=340&fit=crop", bullets:["Warm wool blend","Machine washable"] },
  { id:10, name:"Elegant Green Leather Long Wallet", cat:"Wallets", price:2250, orig:2500, img:"https://images.unsplash.com/photo-1614267157481-ca2b81ac6fcc?w=400&h=340&fit=crop", bullets:["Deep green tone","Long-form design"] },
  { id:11, name:"Premium Leather Wallet Organizer", cat:"Wallets", price:2250, orig:2500, img:"https://images.unsplash.com/photo-1608667508764-33cf0726b13a?w=400&h=340&fit=crop", bullets:["12 card slots","Full zip-around closure"] },
  { id:12, name:"Premium Leather Wallet with Card Slots", cat:"Wallets", price:2250, orig:2500, img:"https://images.unsplash.com/photo-1517254456976-9bceb8e1f792?w=400&h=340&fit=crop", bullets:["8 card slots","Clear ID window"] },
  { id:13, name:"Premium Tan Brown Long Leather Wallet", cat:"Wallets", price:2250, orig:2500, img:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=340&fit=crop", bullets:["Vintage tan finish","Coin pouch included"] },
  { id:14, name:"Premium Leather Wallet – Elegant and Functional", cat:"Wallets", price:1800, orig:2000, img:"https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=340&fit=crop", bullets:["Classic bifold style","Slim & lightweight"] },
  { id:15, name:"Classic Woolen Muffler – Navy Blue", cat:"Mufflers", price:1440, orig:1600, img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=340&fit=crop", bullets:["Navy blue wool blend","Fringed ends"] },
  { id:16, name:"Handwoven Shawl – Multicolor Stripe", cat:"Shawls", price:2700, orig:3000, img:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=340&fit=crop", bullets:["Vibrant multicolor weave","Artisan crafted"] },
];

export default function Category() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState(SORT_OPTIONS[0]);
  const [priceIdx, setPriceIdx] = useState(0);
  const [cols, setCols] = useState(4);
  const [perPage, setPerPage] = useState(12);
  const [page, setPage] = useState(1);
 const { category } = useParams();
const formate = category ? category.charAt(0).toUpperCase() + category.slice(1).toLowerCase() : "UNCATEGORIZED";
const [activeCat, setActiveCat] = useState(formate);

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
    let list = ALL_PRODUCTS.filter(p => p.price >= r.min && p.price < r.max);
    if (activeCat !== "UNCATEGORIZED") {
      const c = activeCat[0] + activeCat.slice(1).toLowerCase();
      list = list.filter(p => p.cat === c);
    }
    if (sortBy === "Price: low to high") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "Price: high to low") list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "Newness") list = [...list].reverse();
    return list;
  }, [priceIdx, activeCat, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const FS = { fontFamily: "Arial, Helvetica, sans-serif" };

  return (
    <div style={{ ...FS, minHeight: "100vh", background: "#fff" }}>
      {/* Hero */}
      <ShopHero activeCategory={activeCat} setActiveCategory={handleCatChange}  title={formate}/>

      {/* active filters */}
      <div style={{
        display: 'flex', gap: 8, flexWrap: 'wrap', margin: '16px 0',
        position: 'sticky', top: 80, zIndex: 10, paddingLeft:"10px"
      }}>
        {/* category filter tag */}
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
        {/* price filter tag */}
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

      {/* main content with side spacing */}
      <div className="sp-content px-4 sm:px-8 md:px-12 lg:px-16">
        <ShopToolbar
          cols={cols} setCols={setCols}
          perPage={perPage} setPerPage={setPerPage}
          filtersOpen={filtersOpen}
          toggleFilters={() => setFiltersOpen(f => !f)}
           title={formate}
        />

        {/* filter dropdown */}
        {filtersOpen && (
          <ShopFilter
            sortBy={sortBy} setSortBy={(s) => { setSortBy(s); setFiltersOpen(false); }}
            priceIdx={priceIdx} setPriceIdx={handlePriceIdx}
          />
        )}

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
        <Pagination page={page} totalPages={totalPages} setPage={setPage} />
      </div>
    </div>
  );
}