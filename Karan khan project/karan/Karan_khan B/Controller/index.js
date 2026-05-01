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

// Multer setup for disk storage (for products and blog)
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadsDir),
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

// Multer setup for memory storage (for home-products with image_data)
const memoryStorage = multer.memoryStorage();
const uploadMemory = multer({ storage: memoryStorage, limits: { fileSize: 10 * 1024 * 1024 } });

// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'karan_khan',
    connectTimeout: 60000,
    acquireTimeout: 60000,
    timeout: 60000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0
});

db.connect((err) => {
    if (err) {
        console.error('❌ MySQL Error:', err.message);
        process.exit(1);
    }
    console.log('✅ MySQL connected');
});

// Handle connection errors
db.on('error', (err) => {
    console.error('MySQL connection error:', err);
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
        console.log('Reconnecting to MySQL...');
        db.connect((connectErr) => {
            if (connectErr) {
                console.error('Reconnection failed:', connectErr);
            } else {
                console.log('MySQL reconnected successfully');
            }
        });
    }
});

// ========== CREATE HOME_PRODUCTS TABLE ==========
const createHomeProductsTable = `
CREATE TABLE IF NOT EXISTS home_products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    sale_price DECIMAL(10,2),
    category VARCHAR(100) NOT NULL,
    stock INT DEFAULT 0,
    description TEXT,
    image_url VARCHAR(500),
    image_data LONGBLOB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)`;

db.query(createHomeProductsTable, (err) => {
    if (err) console.error('Home products table error:', err);
    else console.log('✅ home_products table ready');
});

// ========== CREATE PRODUCTS TABLE ==========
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

db.query(createProductsTable, (err) => {
    if (err) console.error('Products table error:', err);
    else console.log('✅ products table ready');
});

// ========== CREATE BLOG_DATASSS TABLE ==========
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

db.query(createBlogTable, (err) => {
    if (err) console.error('Blog table error:', err);
    else console.log('✅ blog_datasss table ready');
});

// ========== CREATE BILLING_ORDERS TABLE ==========
const createBillingOrdersTable = `
CREATE TABLE IF NOT EXISTS billing_orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id VARCHAR(100) NOT NULL UNIQUE,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    zip_code VARCHAR(50),
    country VARCHAR(100),
    product_name VARCHAR(255),
    product_price DECIMAL(10,2),
    product_quantity INT DEFAULT 1,
    total_amount DECIMAL(10,2) NOT NULL,
    payment_method VARCHAR(50),
    status VARCHAR(50) DEFAULT 'Pending',
    order_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)`;

db.query(createBillingOrdersTable, (err) => {
    if (err) console.error('Billing orders table error:', err);
    else console.log('✅ billing_orders table ready');
});

// ========== ADD SAMPLE DATA TO HOME_PRODUCTS IF EMPTY ==========
db.query('SELECT COUNT(*) as count FROM home_products', (err, result) => {
    if (!err && result[0].count === 0) {
        const samples = `
            INSERT INTO home_products (name, price, sale_price, category, stock, description) VALUES
            ('Black Peshawari Chappal', 7000, 6300, 'Footwear', 45, 'Premium black leather construction for durability and style.'),
            ('Classic Brown Leather Slide', 5000, 4500, 'Footwear', 28, 'Premium brown leather dual-strap slide.'),
            ('Classic Striped Wool Muffler', 2500, 2250, 'Mufflers', 60, '100% pure wool for maximum warmth.'),
            ('Amber Orange Woolen Shawl', 11000, 9900, 'Shawls', 32, 'Rich amber-orange pure wool shawl.'),
            ('Classic Brown Leather Wallet', 2200, 1980, 'Wallets', 75, 'Genuine full-grain leather exterior.')
        `;
        db.query(samples, (err) => {
            if (err) console.error('Error inserting home product samples:', err);
            else console.log('✅ 5 sample products added to home_products table');
        });
    }
});

// ========== ADD SAMPLE DATA TO PRODUCTS IF EMPTY ==========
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

// ========== ADD SAMPLE DATA TO BLOG_DATASSS IF EMPTY ==========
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

// ==================== HOME_PRODUCTS API ROUTES ====================

// ✅ GET all home products with image_base64
app.get('/api/home-products', (req, res) => {
    console.log('📖 Received GET request to /api/home-products');
    
    const query = `SELECT 
                    id, 
                    name, 
                    price, 
                    sale_price, 
                    category, 
                    stock, 
                    description, 
                    image_url,
                    image_data,
                    created_at, 
                    updated_at 
                  FROM home_products 
                  ORDER BY created_at DESC`;
    
    db.query(query, (err, products) => {
        if (err) {
            console.error('❌ Error fetching products:', err);
            return res.status(500).json({
                success: false,
                message: 'Error fetching products',
                error: err.message
            });
        }
        
        // Convert image_data to base64 for each product
        const productsWithImages = products.map(product => {
            const newProduct = { ...product };
            if (product.image_data && product.image_data.length > 0) {
                const base64Image = product.image_data.toString('base64');
                // Determine image type from first few bytes
                const firstByte = product.image_data[0];
                let mimeType = 'image/jpeg';
                if (firstByte === 0x89 && product.image_data[1] === 0x50) {
                    mimeType = 'image/png';
                } else if (firstByte === 0x47) {
                    mimeType = 'image/gif';
                } else if (firstByte === 0x42) {
                    mimeType = 'image/bmp';
                }
                newProduct.image_base64 = `data:${mimeType};base64,${base64Image}`;
            }
            // Remove image_data from response
            delete newProduct.image_data;
            return newProduct;
        });
        
        console.log(`✅ Found ${productsWithImages.length} products`);
        res.status(200).json({
            success: true,
            data: productsWithImages,
            count: productsWithImages.length
        });
    });
});

// ✅ GET product image by ID (BLOB endpoint)
app.get('/api/home-products/:id/image', (req, res) => {
    const { id } = req.params;
    
    db.query('SELECT image_data FROM home_products WHERE id = ?', [id], (err, results) => {
        if (err) {
            console.error('Error fetching image:', err);
            return res.status(500).json({ error: err.message });
        }
        
        if (results.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        
        const product = results[0];
        
        if (product.image_data && product.image_data.length > 0) {
            const firstByte = product.image_data[0];
            let mimeType = 'image/jpeg';
            if (firstByte === 0x89 && product.image_data[1] === 0x50) {
                mimeType = 'image/png';
            } else if (firstByte === 0x47) {
                mimeType = 'image/gif';
            } else if (firstByte === 0x42) {
                mimeType = 'image/bmp';
            }
            
            res.setHeader('Content-Type', mimeType);
            res.setHeader('Cache-Control', 'public, max-age=31536000');
            res.send(product.image_data);
        } else {
            res.status(404).json({ error: 'No image found' });
        }
    });
});

// ✅ GET single home product by ID
app.get('/api/home-products/:id', (req, res) => {
    const { id } = req.params;
    
    db.query('SELECT * FROM home_products WHERE id = ?', [id], (err, products) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Error fetching product',
                error: err.message
            });
        }
        
        if (products.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        
        const product = products[0];
        if (product.image_data && product.image_data.length > 0) {
            const base64Image = product.image_data.toString('base64');
            const firstByte = product.image_data[0];
            let mimeType = 'image/jpeg';
            if (firstByte === 0x89 && product.image_data[1] === 0x50) {
                mimeType = 'image/png';
            } else if (firstByte === 0x47) {
                mimeType = 'image/gif';
            }
            product.image_base64 = `data:${mimeType};base64,${base64Image}`;
            delete product.image_data;
        }
        
        res.status(200).json({
            success: true,
            data: product
        });
    });
});

app.post('/api/home-products', uploadMemory.single('image'), (req, res) => {
    console.log('📦 Received POST request to /api/home-products');
    console.log('Body:', req.body);
    console.log('File:', req.file ? req.file.originalname : 'No file');
    console.log('File size:', req.file ? req.file.size : 'No file');
    
    const {
        name,
        price,
        sale_price,
        category,
        stock,
        description,
        image_url
    } = req.body;
    
    if (!name || !price || !category) {
        return res.status(400).json({
            success: false,
            message: 'Name, price, and category are required fields'
        });
    }
    
    let imageData = null;
    let finalImageUrl = image_url || null;
    
    if (req.file) {
        imageData = req.file.buffer;
        console.log('✅ Image data stored, size:', imageData.length);
    }
    
    const query = `INSERT INTO home_products 
                   (name, price, sale_price, category, stock, description, image_url, image_data) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    
    db.query(query, [
        name,
        parseFloat(price),
        sale_price ? parseFloat(sale_price) : null,
        category,
        stock ? parseInt(stock) : 0,
        description || null,
        finalImageUrl,
        imageData
    ], (err, result) => {
        if (err) {
            console.error('❌ Error creating product:', err);
            return res.status(500).json({
                success: false,
                message: 'Error creating product',
                error: err.message
            });
        }
        
        console.log('✅ Product created successfully, ID:', result.insertId);
        
        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: {
                id: result.insertId,
                name,
                price,
                sale_price,
                category,
                stock,
                description,
                has_image: !!imageData
            }
        });
    });
});

// ✅ PUT update home product
app.put('/api/home-products/:id', uploadMemory.single('image'), (req, res) => {
    console.log('✏️ Received PUT request to /api/home-products/' + req.params.id);
    
    const { id } = req.params;
    const {
        name,
        price,
        sale_price,
        category,
        stock,
        description,
        image_url
    } = req.body;
    
    db.query('SELECT id FROM home_products WHERE id = ?', [id], (err, existing) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({
                success: false,
                message: 'Database error',
                error: err.message
            });
        }
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        
        let updateFields = [];
        let updateValues = [];
        
        if (name !== undefined) {
            updateFields.push('name = ?');
            updateValues.push(name);
        }
        if (price !== undefined) {
            updateFields.push('price = ?');
            updateValues.push(parseFloat(price));
        }
        if (sale_price !== undefined) {
            updateFields.push('sale_price = ?');
            updateValues.push(sale_price ? parseFloat(sale_price) : null);
        }
        if (category !== undefined) {
            updateFields.push('category = ?');
            updateValues.push(category);
        }
        if (stock !== undefined) {
            updateFields.push('stock = ?');
            updateValues.push(parseInt(stock));
        }
        if (description !== undefined) {
            updateFields.push('description = ?');
            updateValues.push(description || null);
        }
        if (image_url !== undefined) {
            updateFields.push('image_url = ?');
            updateValues.push(image_url || null);
        }
        if (req.file) {
            updateFields.push('image_data = ?');
            updateValues.push(req.file.buffer);
            console.log('✅ Updating image data, size:', req.file.buffer.length);
        }
        
        if (updateFields.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No fields to update'
            });
        }
        
        updateValues.push(id);
        const updateQuery = `UPDATE home_products SET ${updateFields.join(', ')} WHERE id = ?`;
        
        db.query(updateQuery, updateValues, (err2) => {
            if (err2) {
                console.error('❌ Error updating product:', err2);
                return res.status(500).json({
                    success: false,
                    message: 'Error updating product',
                    error: err2.message
                });
            }
            
            console.log('✅ Product updated successfully, ID:', id);
            res.status(200).json({
                success: true,
                message: 'Product updated successfully'
            });
        });
    });
});

// ✅ DELETE home product
app.delete('/api/home-products/:id', (req, res) => {
    console.log('🗑️ Received DELETE request to /api/home-products/' + req.params.id);
    
    const { id } = req.params;
    
    db.query('SELECT id, name FROM home_products WHERE id = ?', [id], (err, checkProduct) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Database error',
                error: err.message
            });
        }
        
        if (checkProduct.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        
        db.query('DELETE FROM home_products WHERE id = ?', [id], (err2) => {
            if (err2) {
                console.error('❌ Error deleting product:', err2);
                return res.status(500).json({
                    success: false,
                    message: 'Error deleting product',
                    error: err2.message
                });
            }
            
            console.log('✅ Product deleted successfully, ID:', id);
            res.status(200).json({
                success: true,
                message: 'Product deleted successfully',
                deletedProduct: {
                    id: id,
                    name: checkProduct[0].name
                }
            });
        });
    });
});

// ==================== PRODUCTS API ROUTES ====================

// ✅ Get all products
app.get('/api/products', (req, res) => {
    db.query('SELECT * FROM products ORDER BY id DESC', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// ✅ Get single product
app.get('/api/products/:id', (req, res) => {
    db.query('SELECT * FROM products WHERE id = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: 'Not found' });
        res.json(result[0]);
    });
});

// ✅ Create product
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

// ✅ Update product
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

// ✅ Delete product
app.delete('/api/products/:id', (req, res) => {
    db.query('DELETE FROM products WHERE id=?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Product deleted' });
    });
});

// ==================== BLOG_DATASSS API ROUTES ====================

// ✅ Get all blog posts with pagination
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

// ✅ Get single blog post
app.get('/api/blog-datasss/:id', (req, res) => {
    db.query('SELECT * FROM blog_datasss WHERE id = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: 'Not found' });
        res.json(result[0]);
    });
});

// ✅ Create blog post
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

// ✅ Update blog post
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

// ✅ Delete blog post
app.delete('/api/blog-datasss/:id', (req, res) => {
    db.query('DELETE FROM blog_datasss WHERE id=?', [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Blog post deleted' });
    });
});

// ✅ Get blog stats summary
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

// ✅ Alternative blog-data endpoint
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

// ✅ Blog data stats summary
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

// ✅ POST API (NO STATUS)
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Name, Email, and Message are required",
    });
  }

  const created_at = new Date();

  const sql =
    "INSERT INTO contacts (name, email, subject, message, created_at) VALUES (?, ?, ?, ?, ?)";

  db.query(
    sql,
    [name, email, subject, message, created_at],
    (err, result) => {
      if (err) {
        console.error("❌ Insert Error:", err);
        return res.status(500).json({
          success: false,
          message: "Database error",
        });
      }

      res.status(201).json({
        success: true,
        message: "Message saved successfully",
        data: {
          id: result.insertId,
          name,
          email,
          subject,
          message,
          created_at,
        },
      });
    }
  );
});

// ✅ GET API (optional - view messages)
app.get("/api/contact", (req, res) => {
  const sql = "SELECT * FROM contacts ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(results);
  });
});

// ==================== BILLING ORDERS API ROUTES ====================

// ✅ GET all billing orders
app.get('/api/billing-orders', (req, res) => {
    console.log('📖 Received GET request to /api/billing-orders');
    
    const sql = `SELECT * FROM billing_orders ORDER BY created_at DESC`;
    
    db.query(sql, (err, results) => {
        if (err) {
            console.error('❌ Error fetching billing orders:', err);
            return res.status(500).json({
                success: false,
                message: 'Error fetching orders',
                error: err.message
            });
        }
        
        console.log(`✅ Found ${results.length} billing orders`);
        res.status(200).json({
            success: true,
            data: results,
            count: results.length
        });
    });
});

// ✅ GET single billing order by order_id
app.get('/api/billing-orders/:orderId', (req, res) => {
    const { orderId } = req.params;
    
    const sql = `SELECT * FROM billing_orders WHERE order_id = ?`;
    
    db.query(sql, [orderId], (err, results) => {
        if (err) {
            console.error('❌ Error fetching order:', err);
            return res.status(500).json({
                success: false,
                message: 'Error fetching order',
                error: err.message
            });
        }
        
        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: results[0]
        });
    });
});

// ✅ POST - Create new billing order
app.post('/api/billing-orders', (req, res) => {
    console.log('📦 Received POST request to /api/billing-orders');
    console.log('Body:', req.body);
    
    const {
        order_id,
        first_name,
        last_name,
        email,
        phone,
        address,
        city,
        state,
        zip_code,
        country,
        product_name,
        product_price,
        product_quantity,
        total_amount,
        payment_method,
        status
    } = req.body;
    
    if (!first_name || !last_name || !email || !total_amount) {
        return res.status(400).json({
            success: false,
            message: 'First name, last name, email, and total amount are required'
        });
    }
    
    const generatedOrderId = order_id || `ORD-${Date.now()}`;
    const orderDate = new Date().toISOString().split('T')[0];
    
    const sql = `INSERT INTO billing_orders 
                 (order_id, first_name, last_name, email, phone, address, city, state, zip_code, country, product_name, product_price, product_quantity, total_amount, payment_method, status, order_date) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    
    db.query(sql, [
        generatedOrderId,
        first_name,
        last_name,
        email,
        phone || null,
        address || null,
        city || null,
        state || null,
        zip_code || null,
        country || null,
        product_name || null,
        product_price ? parseFloat(product_price) : null,
        product_quantity ? parseInt(product_quantity) : 1,
        parseFloat(total_amount),
        payment_method || null,
        status || 'Pending',
        orderDate
    ], (err, result) => {
        if (err) {
            console.error('❌ Error creating billing order:', err);
            return res.status(500).json({
                success: false,
                message: 'Error creating order',
                error: err.message
            });
        }
        
        console.log('✅ Billing order created successfully, ID:', result.insertId);
        
        res.status(201).json({
            success: true,
            message: 'Billing order created successfully',
            data: {
                id: result.insertId,
                order_id: generatedOrderId,
                first_name,
                last_name,
                email,
                total_amount,
                status: status || 'Pending'
            }
        });
    });
});

// ✅ PUT - Update billing order status
app.put('/api/billing-orders/:orderId', (req, res) => {
    const { orderId } = req.params;
    const { status, phone, address, city, state, zip_code, country } = req.body;
    
    const sql = `UPDATE billing_orders 
                 SET status = COALESCE(?, status),
                     phone = COALESCE(?, phone),
                     address = COALESCE(?, address),
                     city = COALESCE(?, city),
                     state = COALESCE(?, state),
                     zip_code = COALESCE(?, zip_code),
                     country = COALESCE(?, country)
                 WHERE order_id = ?`;
    
    db.query(sql, [
        status,
        phone,
        address,
        city,
        state,
        zip_code,
        country,
        orderId
    ], (err, result) => {
        if (err) {
            console.error('❌ Error updating order:', err);
            return res.status(500).json({
                success: false,
                message: 'Error updating order',
                error: err.message
            });
        }
        
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }
        
        console.log('✅ Billing order updated successfully');
        
        res.status(200).json({
            success: true,
            message: 'Order updated successfully',
            order_id: orderId
        });
    });
});

// ✅ DELETE - Delete billing order
app.delete('/api/billing-orders/:orderId', (req, res) => {
    const { orderId } = req.params;
    
    const sql = `DELETE FROM billing_orders WHERE order_id = ?`;
    
    db.query(sql, [orderId], (err, result) => {
        if (err) {
            console.error('❌ Error deleting order:', err);
            return res.status(500).json({
                success: false,
                message: 'Error deleting order',
                error: err.message
            });
        }
        
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }
        
        console.log('✅ Billing order deleted successfully');
        
        res.status(200).json({
            success: true,
            message: 'Order deleted successfully',
            order_id: orderId
        });
    });
});

// ==================== TEST ENDPOINT ====================
app.get('/test', (req, res) => {
    res.json({ message: 'Server is working!', timestamp: new Date() });
});

// ==================== START SERVER ====================
app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n✅ Server running on http://localhost:${PORT}`);
    console.log(`🏠 Home Products API: http://localhost:${PORT}/api/home-products`);
    console.log(`🖼️  Product Image API: http://localhost:${PORT}/api/home-products/:id/image`);
    console.log(`📦 Products API (Shop): http://localhost:${PORT}/api/products`);
    console.log(`📝 Blog API: http://localhost:${PORT}/api/blog-datasss`);
    console.log(`📊 Blog Stats: http://localhost:${PORT}/api/blog-datasss/stats/summary`);
    console.log(`💳 Billing Orders API: http://localhost:${PORT}/api/billing-orders`);
    console.log(`🧪 Test: http://localhost:${PORT}/test\n`);
});