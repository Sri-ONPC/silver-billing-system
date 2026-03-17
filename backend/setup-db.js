const mysql = require('mysql2');
require('dotenv').config();

// Database connection (without database initially)
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'Sri@22501391',
  port: process.env.DB_PORT || 3306,
  multipleStatements: true
});

// Sample products data
const sampleProducts = [
  // Rings
  {
    name: 'Classic Silver Band Ring',
    category: 'Rings',
    weight: 6,
    making_charges: 250,
    image_url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80',
    description: 'Elegant sterling silver band ring with polished finish. Perfect for everyday wear.'
  },
  {
    name: 'Celtic Design Silver Ring',
    category: 'Rings',
    weight: 8,
    making_charges: 350,
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa4YDFNNQi7SresjyCaEHUENMvL9BaACPKRw&s',
    description: 'Intricate Celtic knot pattern ring in pure silver. Unique traditional design.'
  },
  {
    name: 'Oxidized Silver Ring',
    category: 'Rings',
    weight: 7,
    making_charges: 300,
    image_url: 'https://m.media-amazon.com/images/I/715cRBYEdfL._AC_UY300_.jpg',
    description: 'Vintage oxidized silver ring with antique finish. Bold and stylish statement piece.'
  },
  {
    name: 'Stone Studded Silver Ring',
    category: 'Rings',
    weight: 9,
    making_charges: 450,
    image_url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80',
    description: 'Beautiful silver ring adorned with semi-precious stones. Elegant and eye-catching.'
  },
  {
    name: 'Vintage Silver Ring',
    category: 'Rings',
    weight: 10,
    making_charges: 400,
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9q-ekLcBnkmTHOOO52mEe81n18UVbuPjYFQ&s',
    description: 'Classic vintage design silver ring. Timeless elegance for special occasions.'
  },

  // Necklaces
  {
    name: 'Temple Silver Necklace',
    category: 'Necklaces',
    weight: 150,
    making_charges: 5000,
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQKq_Jpx91L4c-ShnlPb_LNbuLOoiIwTGz-Q&s',
    description: 'Traditional temple design necklace in pure silver. Intricate craftsmanship with deity motifs.'
  },
  {
    name: 'Curb Silver Chain',
    category: 'Necklaces',
    weight: 35,
    making_charges: 800,
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPWtiAcMK3smPIWYnlYy-nhFfLOZ48mQtiiA&s',
    description: 'Sleek curb chain necklace in sterling silver. Versatile and durable design.'
  },
  {
    name: 'Silver Heart Pendant Necklace',
    category: 'Necklaces',
    weight: 25,
    making_charges: 600,
    image_url: 'https://m.media-amazon.com/images/I/41Eqfk8gwKL._SL1100_.jpg',
    description: 'Delicate heart pendant on silver chain. Perfect gift for loved ones.'
  },

  // Bracelets
  {
    name: 'Silver Charm Bracelet',
    category: 'Bracelets',
    weight: 25,
    making_charges: 700,
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3orRvZgNzSzPtDg3vUbHl6o_qHe5FyNshQw&s',
    description: 'Charming bracelet with multiple silver charms. Customizable and personal.'
  },
  {
    name: 'Plain Silver Kada',
    category: 'Bracelets',
    weight: 45,
    making_charges: 1000,
    image_url: 'https://karizmajewels.in/cdn/shop/products/saaaaaru7001.jpg?v=1675946947',
    description: 'Solid plain silver kada bangle. Traditional and sturdy design.'
  },

  // Earrings
  {
    name: 'Silver Stud Earrings',
    category: 'Earrings',
    weight: 5,
    making_charges: 200,
    image_url: 'https://siddhisilver.in/cdn/shop/files/pure-silver-oxidised-earrings.jpg',
    description: 'Simple and elegant silver stud earrings. Perfect for daily wear.'
  },
  {
    name: 'Oxidized Silver Jhumkas',
    category: 'Earrings',
    weight: 20,
    making_charges: 600,
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR3DxKSkySHyzvvCR8Jkb9BrET-BS_pZn_vA&s',
    description: 'Traditional oxidized jhumka earrings. Ethnic and beautiful design.'
  },

  // Anklets
  {
    name: 'Heavy Silver Payal',
    category: 'Anklets',
    weight: 80,
    making_charges: 1600,
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzQUoMsXbZ8z14LO6ghvEa2lUruzJ4WJm4IA&s',
    description: 'Heavy traditional silver payal anklet. Ornate design with ghungroos.'
  },
  {
    name: 'Ghungroo Silver Anklet',
    category: 'Anklets',
    weight: 60,
    making_charges: 1500,
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9aAL8fw04LpYVt8_htL9JYmAv3bkdVdGn4A&s',
    description: 'Silver anklet with musical ghungroo bells. Traditional and melodious.'
  },

  // Silver Coins
  {
    name: 'Lakshmi Silver Coin 10g',
    category: 'Silver Coins',
    weight: 10,
    making_charges: 100,
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcKRrGIvssX_x9WPqQPqWGK-TZzSRjVDVSpA&s',
    description: 'Pure silver coin with Goddess Lakshmi engraving. Auspicious for gifting.'
  },
  {
    name: 'Ganesha Silver Coin 20g',
    category: 'Silver Coins',
    weight: 20,
    making_charges: 150,
    image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhA691qeTy1R4UnxvKpIVjBRAjf-MU0um1tg&s',
    description: 'Silver coin featuring Lord Ganesha. Perfect for religious occasions.'
  }
];

// Create tables and insert sample data
const createTablesAndData = (dbConnection) => {
  // Create tables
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

  dbConnection.query(createTables, (err) => {
    if (err) {
      console.error('Error creating tables:', err);
      dbConnection.end();
      return;
    }
    console.log('Tables created successfully');

    // Insert sample products
    const insertProduct = 'INSERT INTO products (name, category, weight, making_charges, image_url, description) VALUES (?, ?, ?, ?, ?, ?)';

    let insertedCount = 0;
    const totalProducts = sampleProducts.length;

    sampleProducts.forEach(product => {
      dbConnection.query(insertProduct, [
        product.name,
        product.category,
        product.weight,
        product.making_charges,
        product.image_url,
        product.description
      ], (err) => {
        if (err) {
          console.error('Error inserting product:', product.name, err);
        } else {
          insertedCount++;
          console.log(`Inserted product: ${product.name}`);
        }

        // Check if all products are inserted
        if (insertedCount === totalProducts) {
          console.log(`Successfully inserted ${insertedCount} sample products`);
          console.log('Database setup completed successfully!');
          dbConnection.end();
          process.exit(0);
        }
      });
    });
  });
};

// Setup database
const setupDatabase = () => {
  console.log('Setting up database...');

  // Create database if it doesn't exist
  const dbName = process.env.DB_NAME || 'archana_jewel_palace';
  const createDbQuery = `CREATE DATABASE IF NOT EXISTS ${dbName}`;
  db.query(createDbQuery, (err) => {
    if (err) {
      console.error('Error creating database:', err);
      db.end();
      process.exit(1);
    }
    console.log('Database created or already exists');

    // Close initial connection and reconnect with database
    db.end();
    const dbWithName = mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'Sri@22501391',
      database: dbName,
      port: process.env.DB_PORT || 3306,
      multipleStatements: true
    });

    // Continue with table creation using the new connection
    createTablesAndData(dbWithName);
  });
};

// Connect and setup
db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    process.exit(1);
  }
  console.log('Connected to MySQL');
  setupDatabase();
});