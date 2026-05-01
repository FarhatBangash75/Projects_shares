import HeroBanner from "../Components/home/HeroBanner";
import { ProductSection } from "../Components/home/ProductSection";

const FOOTWEARS = [
  {
    id: 1,
    slug: "black-peshawari-chappal",
    name: "Black Peshawari Chappal – Handcrafted Elegance for Men",
    category: "Footwear",
    image: "./product.jpeg", 
    originalPrice: 7000,
    salePrice: 6300,
    discount: "-10%",
    bullets: [
      "Premium black leather construction for durability and style.",
      "Features adjustable buckle strap for a secure fit.",
      "Handcrafted by skilled artisans from Peshawar.",
    ],
  },
  {
    id: 2,
    slug: "classic-brown-leather-slide",
    name: "Classic Brown Leather Slide – Premium Comfort & Style",
    category: "Footwear",
    image: null,
    originalPrice: 5000,
    salePrice: 4500,
    discount: "-10%",
    bullets: [
      "Premium brown leather dual-strap slide.",
      "Soft cushioned footbed for everyday comfort.",
      "Versatile design for casual and formal wear.",
    ],
  },
  {
    id: 3,
    slug: "classic-brown-leather-slingback",
    name: "Classic Brown Leather Slingback Chappals",
    category: "Footwear",
    image: null,
    originalPrice: 7000,
    salePrice: 6300,
    discount: "-10%",
    bullets: [
      "Genuine leather upper with slingback strap.",
      "Comfortable padded insole.",
      "Traditional Peshawari craftsmanship.",
    ],
  },
  {
    id: 4,
    slug: "elegant-white-leather-chappal",
    name: "Elegant White Leather Chappal",
    category: "Footwear",
    image: null,
    originalPrice: 7000,
    salePrice: 6300,
    discount: "-10%",
    bullets: [
      "Pure white full-grain leather.",
      "Gold-tone hardware accents.",
      "Lightweight sole for all-day wear.",
    ],
  },
];

const MUFFLERS = [
  {
    id: 5,
    slug: "classic-striped-muffler-brown",
    name: "Classic Striped Wool Muffler – Brown & Cream",
    category: "Mufflers",
    image: null,
    originalPrice: 2500,
    salePrice: 2250,
    discount: "-10%",
    bullets: [
      "100% pure wool for maximum warmth.",
      "Traditional striped pattern in earthy tones.",
      "Soft fringed ends for a refined finish.",
    ],
  },
  {
    id: 6,
    slug: "classic-striped-muffler-multi",
    name: "Multi-Color Striped Wool Muffler",
    category: "Mufflers",
    image: null,
    originalPrice: 2500,
    salePrice: 2250,
    discount: "-10%",
    bullets: [
      "Vibrant multi-color stripe design.",
      "Warm and lightweight pure wool blend.",
      "Handwoven by local artisans.",
    ],
  },
  {
    id: 7,
    slug: "classic-striped-muffler-grey",
    name: "Grey Tone Striped Wool Muffler",
    category: "Mufflers",
    image: null,
    originalPrice: 2500,
    salePrice: 2250,
    discount: "-10%",
    bullets: [
      "Neutral grey palette, easy to pair.",
      "Thick weave for cold weather protection.",
      "Traditional Pakistani craft.",
    ],
  },
  {
    id: 8,
    slug: "premium-dark-muffler",
    name: "Premium Dark Wool Muffler – Classic & Warm",
    category: "Mufflers",
    image: null,
    originalPrice: 2500,
    salePrice: 2250,
    discount: "-10%",
    bullets: [
      "Rich dark tones for a sophisticated look.",
      "Extra-length design for versatile styling.",
      "Premium wool with natural warmth.",
    ],
  },
];

const SHAWLS = [
  {
    id: 9,
    slug: "amber-orange-woolen-shawl",
    name: "Amber Orange Premium Woolen Shawl – Elegant & Warm",
    category: "Shawls",
    image: null,
    originalPrice: 11000,
    salePrice: 9900,
    discount: "-10%",
    bullets: [
      "Rich amber-orange pure wool shawl.",
      "Signature KK brand stripe in red & green.",
      "Generous size for full coverage.",
    ],
  },
  {
    id: 10,
    slug: "beige-woolen-shawl",
    name: "Beige Premium Woolen Shawl – Elegant & Timeless",
    category: "Shawls",
    image: null,
    originalPrice: 11000,
    salePrice: 9900,
    discount: "-10%",
    bullets: [
      "Soft natural beige tone.",
      "Lightweight yet warm construction.",
      "Perfect for weddings and formal events.",
    ],
  },
  {
    id: 11,
    slug: "black-woolen-shawl",
    name: "Black Premium Woolen Shawl – Timeless & Sophisticated",
    category: "Shawls",
    image: null,
    originalPrice: 11000,
    salePrice: 9900,
    discount: "-10%",
    bullets: [
      "Classic black with subtle fringe.",
      "Versatile for all occasions.",
      "Thick weave for extra warmth.",
    ],
  },
  {
    id: 12,
    slug: "charcoal-grey-woolen-shawl",
    name: "Charcoal Grey Premium Woolen Shawl – Classic & Warm",
    category: "Shawls",
    image: null,
    originalPrice: 11000,
    salePrice: 9900,
    discount: "-10%",
    bullets: [
      "Premium woolen shawl with a soft and luxurious texture.",
      "Elegant charcoal grey color with a subtle weave pattern.",
      "Ideal for both casual and formal occasions.",
    ],
  },
];

const WALLETS = [
  {
    id: 13,
    slug: "classic-brown-leather-wallet",
    name: "Classic Brown Leather Bifold Wallet",
    category: "Wallets",
    image: null,
    originalPrice: 2200,
    salePrice: 1980,
    discount: "-10%",
    bullets: [
      "Genuine full-grain leather exterior.",
      "Multiple card slots and cash compartment.",
      "Slim profile for everyday carry.",
    ],
  },
  {
    id: 14,
    slug: "black-slim-leather-wallet",
    name: "Black Slim Leather Wallet – Minimalist Design",
    category: "Wallets",
    image: null,
    originalPrice: 2200,
    salePrice: 1980,
    discount: "-10%",
    bullets: [
      "Sleek matte black leather finish.",
      "RFID-blocking lining for security.",
      "Ultra-slim 6mm profile.",
    ],
  },
  {
    id: 15,
    slug: "tan-trifold-wallet",
    name: "Tan Leather Trifold Wallet – Classic Everyday",
    category: "Wallets",
    image: null,
    originalPrice: 2200,
    salePrice: 1980,
    discount: "-10%",
    bullets: [
      "Rich tan leather with natural grain.",
      "Trifold design with coin pocket.",
      "Durable stitched edges.",
    ],
  },
  {
    id: 16,
    slug: "dark-brown-card-wallet",
    name: "Dark Brown Card Wallet – Compact & Stylish",
    category: "Wallets",
    image: null,
    originalPrice: 2200,
    salePrice: 1980,
    discount: "-10%",
    bullets: [
      "Compact size for front pocket carry.",
      "Deep brown with contrast stitching.",
      "Holds up to 8 cards plus bills.",
    ],
  },
];

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero slider */}
      <HeroBanner />

      {/* Product sections */}
      <ProductSection title="FOOTWEARS" products={FOOTWEARS} />
      <ProductSection title="MUFFLERS"  products={MUFFLERS} />
      <ProductSection title="SHAWLS"    products={SHAWLS} />
      <ProductSection title="WALLETS"   products={WALLETS} />
    </div>
  );
}












import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create uploads folder
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
    console.log('✅ Uploads folder created');
}

// Serve static files
app.use('/uploads', express.static(uploadsDir));

// Multer setup for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadsDir),
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'karan_khan'
});

db.connect((err) => {
    if (err) {
        console.error('❌ MySQL Error:', err.message);
        process.exit(1);
    }
    console.log('✅ MySQL connected');
});

// ========== CREATE PRODUCTS TABLE (for Dashboard Shop) ==========
const createProductsTable = `
CREATE TABLE IF NOT EXISTS products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    salePrice DECIMAL(10,2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    image VARCHAR(500),
    stock INT DEFAULT 0,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

// ========== CREATE BLOG_DATASSS TABLE (for Blog Page) ==========
const createBlogTable = `
CREATE TABLE IF NOT EXISTS blog_datasss (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    salePrice DECIMAL(10,2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    image VARCHAR(500),
    stock INT DEFAULT 0,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

// Create both tables
db.query(createProductsTable, (err) => {
    if (err) console.error('Products table error:', err);
    else console.log('✅ Products table ready');
});

db.query(createBlogTable, (err) => {
    if (err) console.error('Blog table error:', err);
    else console.log('✅ blog_datasss table ready');
});

// ========== ADD SAMPLE DATA IF TABLES ARE EMPTY ==========

// Add sample products to products table
db.query('SELECT COUNT(*) as count FROM products', (err, result) => {
    if (!err && result[0].count === 0) {
        const samples = `
            INSERT INTO products (name, price, salePrice, category, stock, description) VALUES
            ('Classic Leather Wallet', 2500, 1999, 'Wallets', 45, 'Genuine leather wallet with RFID protection'),
            ('Premium Backpack', 4500, 3999, 'Bags', 28, 'Water-resistant backpack with laptop compartment'),
            ('Slim Belt', 1200, 999, 'Accessories', 60, 'Premium leather belt with metal buckle'),
            ('Smart Watch Strap', 800, 599, 'Accessories', 75, 'Silicone sports band for smartwatches'),
            ('Leather Laptop Sleeve', 1800, 1499, 'Bags', 32, 'Protective laptop sleeve with soft lining')
        `;
        db.query(samples, (err) => {
            if (err) console.error('Error inserting samples:', err);
            else console.log('✅ 5 sample products added to products table');
        });
    }
});

// Add sample blog posts to blog_datasss table
db.query('SELECT COUNT(*) as count FROM blog_datasss', (err, result) => {
    if (!err && result[0].count === 0) {
        const samples = `
            INSERT INTO blog_datasss (name, price, salePrice, category, stock, description) VALUES
            ('5 Ways to Style Leather Bags', 0, 0, 'Fashion', 0, 'Learn how to style your leather bags for any occasion'),
            ('Top 10 Wallet Trends 2024', 0, 0, 'Trends', 0, 'Discover the hottest wallet trends this year'),
            ('Caring for Your Leather Goods', 0, 0, 'Care Tips', 0, 'Essential tips to maintain your leather products'),
            ('The History of Leather Crafting', 0, 0, 'History', 0, 'Explore the rich history of leather craftsmanship'),
            ('Sustainable Leather Production', 0, 0, 'Sustainability', 0, 'How leather industry is becoming eco-friendly')
        `;
        db.query(samples, (err) => {
            if (err) console.error('Error inserting blog samples:', err);
            else console.log('✅ 5 sample blog posts added to blog_datasss table');
        });
    }
});

// ========== PRODUCTS ROUTES (for Dashboard Shop) ==========

// Get all products
app.get('/api/products', (req, res) => {
    db.query('SELECT * FROM products ORDER BY id DESC', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Get single product
app.get('/api/products/:id', (req, res) => {
    db.query('SELECT * FROM products WHERE id = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: 'Not found' });
        res.json(result[0]);
    });
});

// Create product
app.post('/api/products', upload.single('image'), (req, res) => {
    const { name, price, salePrice, category, stock, description } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;
    
    if (!name || !price || !salePrice || !category) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const sql = `INSERT INTO products (name, price, salePrice, category, image, stock, description) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;
    
    db.query(sql, [name, price, salePrice, category, image, stock, description], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Product created', id: result.insertId });
    });
});

// Update product
app.put('/api/products/:id', upload.single('image'), (req, res) => {
    const { name, price, salePrice, category, stock, description } = req.body;
    const id = req.params.id;
    
    if (req.file) {
        const image = `/uploads/${req.file.filename}`;
        const sql = 'UPDATE products SET name=?, price=?, salePrice=?, category=?, image=?, stock=?, description=? WHERE id=?';
        db.query(sql, [name, price, salePrice, category, image, stock, description, id], (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Product updated' });
        });
    } else {
        const sql = 'UPDATE products SET name=?, price=?, salePrice=?, category=?, stock=?, description=? WHERE id=?';
        db.query(sql, [name, price, salePrice, category, stock, description, id], (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Product updated' });
        });
    }
});

// Delete product
app.delete('/api/products/:id', (req, res) => {
    db.query('DELETE FROM products WHERE id=?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Product deleted' });
    });
});

// ========== BLOG_DATASSS ROUTES (for Blog Page) ==========

// Get all blog posts (with pagination)
app.get('/api/blog-datasss', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    
    db.query('SELECT COUNT(*) as total FROM blog_datasss', (err, countResult) => {
        if (err) return res.status(500).json({ error: err.message });
        
        const total = countResult[0].total;
        const totalPages = Math.ceil(total / limit);
        
        db.query('SELECT * FROM blog_datasss ORDER BY id DESC LIMIT ? OFFSET ?', [limit, offset], (err, products) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ products, totalPages, currentPage: page, total });
        });
    });
});

// Get single blog post
app.get('/api/blog-datasss/:id', (req, res) => {
    db.query('SELECT * FROM blog_datasss WHERE id = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: 'Not found' });
        res.json(result[0]);
    });
});

// Create blog post
app.post('/api/blog-datasss', upload.single('image'), (req, res) => {
    const { name, price, salePrice, category, stock, description } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;
    
    const sql = `INSERT INTO blog_datasss (name, price, salePrice, category, image, stock, description) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;
    
    db.query(sql, [name, price || 0, salePrice || 0, category, image, stock || 0, description], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Blog post created', id: result.insertId });
    });
});

// Update blog post
app.put('/api/blog-datasss/:id', upload.single('image'), (req, res) => {
    const { name, price, salePrice, category, stock, description } = req.body;
    const id = req.params.id;
    
    if (req.file) {
        const image = `/uploads/${req.file.filename}`;
        const sql = 'UPDATE blog_datasss SET name=?, price=?, salePrice=?, category=?, image=?, stock=?, description=? WHERE id=?';
        db.query(sql, [name, price, salePrice, category, image, stock, description, id], (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Blog post updated' });
        });
    } else {
        const sql = 'UPDATE blog_datasss SET name=?, price=?, salePrice=?, category=?, stock=?, description=? WHERE id=?';
        db.query(sql, [name, price, salePrice, category, stock, description, id], (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Blog post updated' });
        });
    }
});

// Delete blog post
app.delete('/api/blog-datasss/:id', (req, res) => {
    db.query('DELETE FROM blog_datasss WHERE id=?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Blog post deleted' });
    });
});

// Get blog stats summary
app.get('/api/blog-datasss/stats/summary', (req, res) => {
    const sql = `
        SELECT 
            COUNT(*) as totalProducts,
            SUM(stock) as totalStock,
            SUM(price * stock) as totalValue,
            COUNT(DISTINCT category) as totalCategories
        FROM blog_datasss
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results[0] || { totalProducts: 0, totalStock: 0, totalValue: 0, totalCategories: 0 });
    });
});

// ========== BLOG-DATA ENDPOINTS (Alternative for BlogPage) ==========
app.get('/api/blog-data', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 3;
    const offset = (page - 1) * limit;
    
    db.query('SELECT COUNT(*) as total FROM blog_datasss', (err, countResult) => {
        if (err) return res.status(500).json({ error: err.message });
        
        const total = countResult[0].total;
        const totalPages = Math.ceil(total / limit);
        
        db.query('SELECT * FROM blog_datasss ORDER BY id DESC LIMIT ? OFFSET ?', [limit, offset], (err, products) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ posts: products, totalPages, currentPage: page, total });
        });
    });
});

app.get('/api/blog-data/stats/summary', (req, res) => {
    const sql = `
        SELECT 
            COUNT(*) as totalProducts,
            SUM(stock) as totalStock,
            SUM(price * stock) as totalValue,
            COUNT(DISTINCT category) as totalCategories
        FROM blog_datasss
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results[0]);
    });
});

// Test endpoint
app.get('/test', (req, res) => {
    res.json({ message: 'Server is working!', timestamp: new Date() });
});























































































































































































// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n✅ Server running on http://localhost:${PORT}`);
    console.log(`📦 Products API (Shop): http://localhost:${PORT}/api/products`);
    console.log(`📝 Blog API: http://localhost:${PORT}/api/blog-datasss`);
    console.log(`📊 Blog Stats: http://localhost:${PORT}/api/blog-datasss/stats/summary`);
    console.log(`🧪 Test: http://localhost:${PORT}/test\n`);
});
//