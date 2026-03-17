require('dotenv').config();
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'archana_jewel_palace',
  port: process.env.DB_PORT || 3306,
});

const products = [
  { name: 'Classic Silver Band Ring', category: 'Rings', weight: 6, making_charges: 250, image_url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80', description: 'Elegant sterling silver band ring with polished finish. Perfect for everyday wear.' },
  { name: 'Celtic Design Silver Ring', category: 'Rings', weight: 8, making_charges: 350, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa4YDFNNQi7SresjyCaEHUENMvL9BaACPKRw&s', description: 'Intricate Celtic knot pattern ring in pure silver. Unique traditional design.' },
  { name: 'Oxidized Silver Ring', category: 'Rings', weight: 7, making_charges: 300, image_url: 'https://m.media-amazon.com/images/I/715cRBYEdfL._AC_UY300_.jpg', description: 'Vintage oxidized silver ring with antique finish. Bold and stylish statement piece.' },
  { name: 'Stone Studded Silver Ring', category: 'Rings', weight: 9, making_charges: 450, image_url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80', description: 'Beautiful silver ring adorned with semi-precious stones. Elegant and eye-catching.' },
  { name: 'Vintage Silver Ring', category: 'Rings', weight: 10, making_charges: 400, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9q-ekLcBnkmTHOOO52mEe81n18UVbuPjYFQ&s', description: 'Classic vintage design silver ring. Timeless elegance for special occasions.' },
  { name: 'Temple Silver Necklace', category: 'Necklaces', weight: 150, making_charges: 5000, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQKq_Jpx91L4c-ShnlPb_LNbuLOoiIwTGz-Q&s', description: 'Traditional temple design necklace in pure silver. Intricate craftsmanship with deity motifs.' },
  { name: 'Curb Silver Chain', category: 'Necklaces', weight: 35, making_charges: 800, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPWtiAcMK3smPIWYnlYy-nhFfLOZ48mQtiiA&s', description: 'Sleek curb chain necklace in sterling silver. Versatile and durable design.' },
  { name: 'Silver Heart Pendant Necklace', category: 'Necklaces', weight: 25, making_charges: 600, image_url: 'https://m.media-amazon.com/images/I/41Eqfk8gwKL._SL1100_.jpg', description: 'Delicate heart pendant on silver chain. Perfect gift for loved ones.' },
  { name: 'Layered Silver Necklace', category: 'Necklaces', weight: 40, making_charges: 900, image_url: 'https://jokerandwitch.com/cdn/shop/products/TEJ314_2.jpg?v=1604475305&width=1080', description: 'Modern layered design silver necklace. Trendy and fashionable statement piece.' },
  { name: 'Antique Silver Necklace', category: 'Necklaces', weight: 60, making_charges: 1500, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ930W53pWkhBwW_1JyT3VVJCbFSp_1EkDXaQ&s', description: 'Antique finish silver necklace with traditional patterns. Heritage jewelry piece.' },
  { name: 'Silver Charm Bracelet', category: 'Bracelets', weight: 25, making_charges: 700, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3orRvZgNzSzPtDg3vUbHl6o_qHe5FyNshQw&s', description: 'Charming bracelet with multiple silver charms. Customizable and personal.' },
  { name: 'Plain Silver Kada', category: 'Bracelets', weight: 45, making_charges: 1000, image_url: 'https://karizmajewels.in/cdn/shop/products/saaaaaru7001.jpg?v=1675946947', description: 'Solid plain silver kada bangle. Traditional and sturdy design.' },
  { name: 'Baby Silver Kada', category: 'Bracelets', weight: 10, making_charges: 350, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSwVJ6krJ-9WJdF-MYqkxgsfziMeboDigt4g&s', description: 'Delicate silver kada for babies. Safe and comfortable with smooth edges.' },
  { name: 'Engraved Silver Bangle', category: 'Bracelets', weight: 30, making_charges: 800, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOyTDMRefABP--o40ehz_aJHNClc9WvRILWA&s', description: 'Beautiful engraved patterns on silver bangle. Artistic and elegant.' },
  { name: 'Twisted Silver Bracelet', category: 'Bracelets', weight: 20, making_charges: 600, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYdvUIIkDw_lpXKczvXhaUCebdV590uBZ1mQ&s', description: 'Twisted rope design silver bracelet. Modern and sophisticated style.' },
  { name: 'Silver Stud Earrings', category: 'Earrings', weight: 5, making_charges: 200, image_url: 'https://siddhisilver.in/cdn/shop/files/pure-silver-oxidised-earrings.jpg', description: 'Simple and elegant silver stud earrings. Perfect for daily wear.' },
  { name: 'Oxidized Silver Jhumkas', category: 'Earrings', weight: 20, making_charges: 600, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQR3DxKSkySHyzvvCR8Jkb9BrET-BS_pZn_vA&s', description: 'Traditional oxidized jhumka earrings. Ethnic and beautiful design.' },
  { name: 'Silver Hoop Earrings', category: 'Earrings', weight: 8, making_charges: 300, image_url: 'https://highsparksilver.com/cdn/shop/products/12MM-01_3.jpg?v=1771576093', description: 'Classic hoop earrings in sterling silver. Versatile and trendy.' },
  { name: 'Temple Design Earrings', category: 'Earrings', weight: 15, making_charges: 550, image_url: 'https://images.meesho.com/images/products/612014349/0ii47_512.webp?width=512', description: 'Temple jewelry inspired earrings. Traditional South Indian design.' },
  { name: 'Chandbali Silver Earrings', category: 'Earrings', weight: 12, making_charges: 450, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3H1wCNq_zrCP3khBc5owFJQM4ufay_frPkA&s', description: 'Crescent moon shaped chandbali earrings. Elegant traditional jewelry.' },
  { name: 'Heavy Silver Payal', category: 'Anklets', weight: 80, making_charges: 1600, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzQUoMsXbZ8z14LO6ghvEa2lUruzJ4WJm4IA&s', description: 'Heavy traditional silver payal anklet. Ornate design with ghungroos.' },
  { name: 'Ghungroo Silver Anklet', category: 'Anklets', weight: 60, making_charges: 1500, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9aAL8fw04LpYVt8_htL9JYmAv3bkdVdGn4A&s', description: 'Silver anklet with musical ghungroo bells. Traditional and melodious.' },
  { name: 'Simple Silver Anklet', category: 'Anklets', weight: 40, making_charges: 1000, image_url: 'https://karatcart.com/cdn/shop/products/66014863_1.jpg?v=1644492877', description: 'Simple and elegant silver anklet. Comfortable for everyday wear.' },
  { name: 'Beaded Silver Payal', category: 'Anklets', weight: 50, making_charges: 1200, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp-Q-WTKGyxY8xNBn1NSxlsQ18LnkVpsZFog&s', description: 'Silver payal with decorative beads. Stylish and traditional.' },
  { name: 'Traditional Silver Anklet', category: 'Anklets', weight: 70, making_charges: 1800, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe6Tx8EQ9t_CWb19pjIAiyaJ__o4_2kuqRFA&s', description: 'Traditional design silver anklet. Heritage jewelry with intricate work.' },
  { name: 'Lakshmi Silver Coin 10g', category: 'Silver Coins', weight: 10, making_charges: 100, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcKRrGIvssX_x9WPqQPqWGK-TZzSRjVDVSpA&s', description: 'Pure silver coin with Goddess Lakshmi engraving. Auspicious for gifting.' },
  { name: 'Ganesha Silver Coin 20g', category: 'Silver Coins', weight: 20, making_charges: 150, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhA691qeTy1R4UnxvKpIVjBRAjf-MU0um1tg&s', description: 'Silver coin featuring Lord Ganesha. Perfect for religious occasions.' },
  { name: 'Om Silver Coin 5g', category: 'Silver Coins', weight: 5, making_charges: 50, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFlUkHYV_sE6Lc5QmZ2JZ-qq37qX4qMTdIJg&s', description: 'Small silver coin with Om symbol. Spiritual and meaningful gift.' },
  { name: 'Saraswati Silver Coin 15g', category: 'Silver Coins', weight: 15, making_charges: 120, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLStyO2bYZHpJUzrSqk4vnBFAuFyKLYs_Bmg&s', description: 'Silver coin with Goddess Saraswati. Ideal for students and scholars.' },
  { name: 'Pure Silver Coin 50g', category: 'Silver Coins', weight: 50, making_charges: 300, image_url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEWA-1A76ZVWWVBYknLkKwPFtypymkOJrHiQ&s', description: 'Large pure silver coin for investment. 99.9% purity guaranteed.' },
];

db.connect((err) => {
  if (err) { console.error('DB connection failed:', err.message); process.exit(1); }

  // Clear existing and re-insert all 30
  db.query('DELETE FROM products', (err) => {
    if (err) { console.error('Failed to clear products:', err.message); db.end(); return; }

    const query = 'INSERT INTO products (name, category, weight, making_charges, image_url, description) VALUES ?';
    const values = products.map(p => [p.name, p.category, p.weight, p.making_charges, p.image_url, p.description]);

    db.query(query, [values], (err, result) => {
      if (err) { console.error('Failed to seed products:', err.message); }
      else { console.log(`✅ Seeded ${result.affectedRows} products successfully.`); }
      db.end();
    });
  });
});
