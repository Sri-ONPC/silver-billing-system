const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Sri@22501391',
  database: process.env.DB_NAME || 'archana_jewel_palace',
  port: process.env.DB_PORT || 3306,
  multipleStatements: true
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Initialize database tables
const initDatabase = () => {
  const createTables = `
    CREATE TABLE IF NOT EXISTS customers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      phone VARCHAR(20) NOT NULL,
      address TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS invoices (
      id INT AUTO_INCREMENT PRIMARY KEY,
      invoice_number VARCHAR(50) UNIQUE NOT NULL,
      customer_id INT,
      subtotal DECIMAL(10,2) NOT NULL,
      gst DECIMAL(10,2) NOT NULL,
      total DECIMAL(10,2) NOT NULL,
      silver_rate DECIMAL(8,2) NOT NULL,
      payment_method VARCHAR(50) DEFAULT 'Cash',
      status VARCHAR(50) DEFAULT 'Paid',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (customer_id) REFERENCES customers(id)
    );

    CREATE TABLE IF NOT EXISTS invoice_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      invoice_id INT,
      product_name VARCHAR(255) NOT NULL,
      weight DECIMAL(8,2) NOT NULL,
      quantity INT NOT NULL,
      making_charges DECIMAL(8,2) NOT NULL,
      unit_price DECIMAL(10,2) NOT NULL,
      total_price DECIMAL(10,2) NOT NULL,
      FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL,
      weight DECIMAL(8,2) NOT NULL,
      making_charges DECIMAL(8,2) NOT NULL,
      image_url TEXT,
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  db.query(createTables, (err) => {
    if (err) {
      console.error('Error creating tables:', err);
    } else {
      console.log('Database tables initialized');
    }
  });
};

// Initialize database on startup
initDatabase();

// Routes
app.post('/api/products', (req, res) => {
  const { name, category, weight, makingCharges, image, description } = req.body;
  const query = 'INSERT INTO products (name, category, weight, making_charges, image_url, description) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(query, [name, category, weight, makingCharges, image, description], (err, result) => {
    if (err) return res.status(500).json({ error: 'Failed to add product' });
    res.json({ id: result.insertId.toString(), name, category, weight, makingCharges, image, description, price: 0 });
  });
});

app.put('/api/products/:id', (req, res) => {
  const { name, category, weight, makingCharges, image, description } = req.body;
  const query = 'UPDATE products SET name=?, category=?, weight=?, making_charges=?, image_url=?, description=? WHERE id=?';
  db.query(query, [name, category, weight, makingCharges, image, description, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: 'Failed to update product' });
    res.json({ success: true });
  });
});

app.delete('/api/products/:id', (req, res) => {
  db.query('DELETE FROM products WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: 'Failed to delete product' });
    res.json({ success: true });
  });
});

app.get('/api/products', (req, res) => {
  const query = 'SELECT * FROM products ORDER BY created_at DESC';

  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching products:', err);
      return res.status(500).json({ error: 'Failed to fetch products' });
    }

    // Calculate current price based on silver rate (assuming 261.00 for now)
    const silverRate = 261.00;
    const productsWithPrice = results.map(product => {
      const weight = parseFloat(product.weight);
      const makingCharges = parseFloat(product.making_charges);
      const calculatedPrice = (weight * silverRate) + makingCharges;
      return {
        id: product.id.toString(), // Convert ID to string to match frontend
        name: product.name,
        category: product.category,
        price: calculatedPrice,
        weight: weight,
        image: product.image_url, // Map image_url to image
        description: product.description,
        makingCharges: makingCharges // Map making_charges to makingCharges
      };
    });

    res.json(productsWithPrice);
  });
});

app.post('/api/invoice', (req, res) => {
  const { customer, items, subtotal, gst, total, silverRate, paymentMethod } = req.body;

  // Start transaction
  db.beginTransaction((err) => {
    if (err) {
      console.error('Error starting transaction:', err);
      return res.status(500).json({ error: 'Failed to create invoice' });
    }

    // Insert customer
    const customerQuery = 'INSERT INTO customers (name, phone, address) VALUES (?, ?, ?)';
    db.query(customerQuery, [customer.name, customer.phone, customer.address], (err, customerResult) => {
      if (err) {
        return db.rollback(() => {
          console.error('Error inserting customer:', err);
          res.status(500).json({ error: 'Failed to create customer' });
        });
      }

      const customerId = customerResult.insertId;
      const invoiceNumber = `INV-${Date.now()}`;

      // Insert invoice
      const invoiceQuery = 'INSERT INTO invoices (invoice_number, customer_id, subtotal, gst, total, silver_rate, payment_method) VALUES (?, ?, ?, ?, ?, ?, ?)';
      db.query(invoiceQuery, [invoiceNumber, customerId, subtotal, gst, total, silverRate, paymentMethod], (err, invoiceResult) => {
        if (err) {
          return db.rollback(() => {
            console.error('Error inserting invoice:', err);
            res.status(500).json({ error: 'Failed to create invoice' });
          });
        }

        const invoiceId = invoiceResult.insertId;

        // Insert invoice items
        const itemPromises = items.map(item => {
          return new Promise((resolve, reject) => {
            const itemQuery = 'INSERT INTO invoice_items (invoice_id, product_name, weight, quantity, making_charges, unit_price, total_price) VALUES (?, ?, ?, ?, ?, ?, ?)';
            db.query(itemQuery, [
              invoiceId,
              item.name,
              item.weight,
              item.quantity,
              item.makingCharges,
              (item.weight * silverRate) + item.makingCharges,
              ((item.weight * silverRate) + item.makingCharges) * item.quantity
            ], (err) => {
              if (err) reject(err);
              else resolve();
            });
          });
        });

        Promise.all(itemPromises)
          .then(() => {
            db.commit((err) => {
              if (err) {
                return db.rollback(() => {
                  console.error('Error committing transaction:', err);
                  res.status(500).json({ error: 'Failed to create invoice' });
                });
              }

              res.json({
                success: true,
                invoice: {
                  id: invoiceId,
                  invoiceNumber,
                  customer,
                  items,
                  subtotal,
                  gst,
                  total,
                  silverRate,
                  paymentMethod,
                  createdAt: new Date()
                }
              });
            });
          })
          .catch((err) => {
            db.rollback(() => {
              console.error('Error inserting invoice items:', err);
              res.status(500).json({ error: 'Failed to create invoice items' });
            });
          });
      });
    });
  });
});

app.get('/api/reports/daily', (req, res) => {
  const date = req.query.date || new Date().toISOString().split('T')[0];

  const query = `
    SELECT
      DATE(i.created_at) as date,
      COUNT(DISTINCT i.id) as total_invoices,
      COUNT(ii.id) as total_items,
      SUM(i.subtotal) as total_subtotal,
      SUM(i.gst) as total_gst,
      SUM(i.total) as total_amount,
      AVG(i.silver_rate) as avg_silver_rate
    FROM invoices i
    LEFT JOIN invoice_items ii ON i.id = ii.invoice_id
    WHERE DATE(i.created_at) = ?
    GROUP BY DATE(i.created_at)
  `;

  db.query(query, [date], (err, results) => {
    if (err) {
      console.error('Error fetching daily report:', err);
      return res.status(500).json({ error: 'Failed to fetch daily report' });
    }

    res.json(results[0] || {
      date,
      total_invoices: 0,
      total_items: 0,
      total_subtotal: 0,
      total_gst: 0,
      total_amount: 0,
      avg_silver_rate: 0
    });
  });
});

app.get('/api/reports/monthly', (req, res) => {
  const month = req.query.month || new Date().toISOString().slice(0, 7); // YYYY-MM format

  const query = `
    SELECT
      DATE_FORMAT(i.created_at, '%Y-%m') as month,
      COUNT(DISTINCT i.id) as total_invoices,
      COUNT(ii.id) as total_items,
      SUM(i.subtotal) as total_subtotal,
      SUM(i.gst) as total_gst,
      SUM(i.total) as total_amount,
      AVG(i.silver_rate) as avg_silver_rate,
      COUNT(DISTINCT i.customer_id) as unique_customers
    FROM invoices i
    LEFT JOIN invoice_items ii ON i.id = ii.invoice_id
    WHERE DATE_FORMAT(i.created_at, '%Y-%m') = ?
    GROUP BY DATE_FORMAT(i.created_at, '%Y-%m')
  `;

  db.query(query, [month], (err, results) => {
    if (err) {
      console.error('Error fetching monthly report:', err);
      return res.status(500).json({ error: 'Failed to fetch monthly report' });
    }

    res.json(results[0] || {
      month,
      total_invoices: 0,
      total_items: 0,
      total_subtotal: 0,
      total_gst: 0,
      total_amount: 0,
      avg_silver_rate: 0,
      unique_customers: 0
    });
  });
});

app.get('/api/reports/weekly', (req, res) => {
  // Get week start date (Monday) from query or use current week
  let weekStart = req.query.weekStart;
  
  if (!weekStart) {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const diff = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    const monday = new Date(today.setDate(diff));
    weekStart = monday.toISOString().split('T')[0];
  }

  const weekEnd = new Date(new Date(weekStart).getTime() + 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const query = `
    SELECT
      DATE(i.created_at) as date,
      COUNT(DISTINCT i.id) as invoices,
      SUM(i.total) as amount
    FROM invoices i
    WHERE DATE(i.created_at) BETWEEN ? AND ?
    GROUP BY DATE(i.created_at)
    ORDER BY DATE(i.created_at)
  `;

  db.query(query, [weekStart, weekEnd], (err, results) => {
    if (err) {
      console.error('Error fetching weekly report:', err);
      return res.status(500).json({ error: 'Failed to fetch weekly report' });
    }

    const totals = results.reduce((acc, row) => ({
      total_invoices: acc.total_invoices + (row.invoices || 0),
      total_amount: acc.total_amount + (row.amount || 0)
    }), { total_invoices: 0, total_amount: 0 });

    res.json({
      weekStart,
      weekEnd,
      total_invoices: totals.total_invoices,
      total_amount: totals.total_amount,
      daywise: results
    });
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Archana Jewel Palace API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;