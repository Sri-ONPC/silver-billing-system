-- Archana Jewel Palace - MySQL Setup Script
-- Run this in MySQL Command Line as root user

-- Create the database
CREATE DATABASE IF NOT EXISTS archana_jewel_palace;
USE archana_jewel_palace;

-- Create the jewelry_user if it doesn't exist
CREATE USER IF NOT EXISTS 'jewelry_user'@'localhost' IDENTIFIED BY 'jewelry123';

-- Grant all privileges
GRANT ALL PRIVILEGES ON archana_jewel_palace.* TO 'jewelry_user'@'localhost';
FLUSH PRIVILEGES;

-- Create tables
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

-- Sample Products
INSERT INTO products (name, category, weight, making_charges, image_url, description) VALUES
('Classic Silver Band Ring', 'Rings', 6, 250, 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80', 'Elegant sterling silver band ring with polished finish. Perfect for everyday wear.'),
('Celtic Design Silver Ring', 'Rings', 8, 350, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa4YDFNNQi7SresjyCaEHUENMvL9BaACPKRw&s', 'Intricate Celtic knot pattern ring in pure silver. Unique traditional design.'),
('Oxidized Silver Ring', 'Rings', 7, 300, 'https://m.media-amazon.com/images/I/715cRBYEdfL._AC_UY300_.jpg', 'Vintage oxidized silver ring with antique finish. Bold and stylish statement piece.'),
('Stone Studded Silver Ring', 'Rings', 9, 450, 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80', 'Beautiful silver ring adorned with semi-precious stones. Elegant and eye-catching.'),
('Vintage Silver Ring', 'Rings', 10, 400, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9q-ekLcBnkmTHOOO52mEe81n18UVbuPjYFQ&s', 'Classic vintage design silver ring. Timeless elegance for special occasions.'),
('Temple Silver Necklace', 'Necklaces', 150, 5000, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQKq_Jpx91L4c-ShnlPb_LNbuLOoiIwTGz-Q&s', 'Traditional temple design necklace in pure silver. Intricate craftsmanship with deity motifs.'),
('Curb Silver Chain', 'Necklaces', 35, 800, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPWtiAcMK3smPIWYnlYy-nhFfLOZ48mQtiiA&s', 'Sleek curb chain necklace in sterling silver. Versatile and durable design.'),
('Silver Heart Pendant Necklace', 'Necklaces', 25, 600, 'https://m.media-amazon.com/images/I/41Eqfk8gwKL._SL1100_.jpg', 'Delicate heart pendant on silver chain. Perfect gift for loved ones.'),
('Silver Charm Bracelet', 'Bracelets', 25, 700, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3orRvZgNzSzPtDg3vUbHl6o_qHe5FyNshQw&s', 'Charming bracelet with multiple silver charms. Customizable and personal.'),
('Plain Silver Kada', 'Bracelets', 45, 1000, 'https://karizmajewels.in/cdn/shop/products/saaaaaru7001.jpg?v=1675946947', 'Solid plain silver kada bangle. Traditional and sturdy design.'),
('Silver Stud Earrings', 'Earrings', 5, 200, 'https://siddhisilver.in/cdn/shop/files/pure-silver-oxidised-earrings.jpg', 'Simple and elegant silver stud earrings. Perfect for daily wear.'),
('Oxidized Silver Jhumkas', 'Earrings', 20, 600, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR3DxKSkySHyzvvCR8Jkb9BrET-BS_pZn_vA&s', 'Traditional oxidized jhumka earrings. Ethnic and beautiful design.'),
('Heavy Silver Payal', 'Anklets', 80, 1600, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzQUoMsXbZ8z14LO6ghvEa2lUruzJ4WJm4IA&s', 'Heavy traditional silver payal anklet. Ornate design with ghungroos.'),
('Ghungroo Silver Anklet', 'Anklets', 60, 1500, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9aAL8fw04LpYVt8_htL9JYmAv3bkdVdGn4A&s', 'Silver anklet with musical ghungroo bells. Traditional and melodious.'),
('Lakshmi Silver Coin 10g', 'Silver Coins', 10, 100, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcKRrGIvssX_x9WPqQPqWGK-TZzSRjVDVSpA&s', 'Pure silver coin with Goddess Lakshmi engraving. Auspicious for gifting.'),
('Ganesha Silver Coin 20g', 'Silver Coins', 20, 150, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhA691qeTy1R4UnxvKpIVjBRAjf-MU0um1tg&s', 'Silver coin featuring Lord Ganesha. Perfect for religious occasions.');

SELECT 'Database setup complete!' as Status;
SELECT COUNT(*) as 'Total Products' FROM products;
