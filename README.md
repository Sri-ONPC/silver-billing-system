# 🏪 Archana Jewel Palace - POS Billing System

A modern Point of Sale (POS) billing system built for jewelry shops, featuring real-time silver rate pricing, inventory management, and comprehensive sales analytics.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9.5-blue)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![MySQL](https://img.shields.io/badge/MySQL-8.0+-orange)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.0-blue)

## ✨ Features

### 👥 For Billing Staff
- **Product Catalog**: Browse jewelry items with real-time pricing
- **Smart Billing**: Add items to bill with quantity controls
- **Live Calculations**: Automatic GST (3%) and total calculations
- **Invoice Generation**: Create and print professional receipts
- **Customer Management**: Store customer details for future reference

### 👨‍💼 For Administrators
- **Product Management**: Add, edit, delete jewelry inventory
- **Sales Analytics**: Daily, weekly, and monthly reports
- **Real-time Pricing**: Live silver rate integration
- **User Authentication**: Secure admin login system
- **Business Insights**: Track revenue, items sold, and customer data

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18 or higher)
- **MySQL** (v8.0 or higher)
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/archana-jewel-palace-pos.git
   cd archana-jewel-palace-pos
   ```

2. **Install dependencies**
   ```bash
   # Install frontend dependencies
   npm install

   # Install backend dependencies
   cd backend
   npm install
   cd ..
   ```

3. **Setup environment variables**
   ```bash
   # Copy environment files
   cp .env.example .env
   cp backend/.env.example backend/.env

   # Edit backend/.env with your MySQL credentials
   nano backend/.env
   ```

4. **Setup database**
   ```bash
   # Run database setup
   cd backend
   npm run setup-db
   cd ..
   ```

5. **Start the application**
   ```bash
   # Terminal 1: Start backend
   cd backend
   npm start

   # Terminal 2: Start frontend
   npm start
   ```

6. **Access the application**
   - **Billing Interface**: http://localhost:3000
   - **Admin Panel**: http://localhost:3000/admin/login
   - **API Documentation**: http://localhost:5000/api/health

## 🔧 Configuration

### Environment Variables

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

#### Backend (backend/.env)
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=archana_jewel_palace
DB_PORT=3306
PORT=5000
```

### Default Admin Credentials
```
Username: admin
Password: admin123
```

⚠️ **Change these credentials in production!**

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/products` | Get all products |
| POST | `/api/invoice` | Create new invoice |
| GET | `/api/reports/daily?date=YYYY-MM-DD` | Daily sales report |
| GET | `/api/reports/weekly` | Weekly sales report |
| GET | `/api/reports/monthly?month=YYYY-MM` | Monthly sales report |

## 🗄️ Database Schema

### Tables
- **products**: Jewelry inventory
- **customers**: Customer information
- **invoices**: Billing transactions
- **invoice_items**: Individual items per invoice

### Sample Data
The system comes with 16 pre-loaded jewelry products across categories:
- Rings (5 items)
- Necklaces (3 items)
- Bracelets (2 items)
- Earrings (2 items)
- Anklets (2 items)
- Silver Coins (2 items)

## 🛠️ Development

### Project Structure
```
silver-project/
├── src/                    # React frontend
│   ├── components/         # Reusable components
│   ├── pages/             # Page components
│   ├── context/           # React context
│   └── types/             # TypeScript types
├── backend/               # Node.js backend
│   ├── server.js          # Express server
│   ├── setup.sql          # Database schema
│   └── mysql-setup.js     # Database utilities
├── public/                # Static assets
└── build/                 # Production build
```

### Available Scripts

#### Frontend
```bash
npm start          # Start development server
npm run build      # Create production build
npm test           # Run tests
npm run eject      # Eject from Create React App
```

#### Backend
```bash
cd backend
npm start          # Start Express server
npm run setup-db   # Initialize database
```

## 🚀 Deployment

### Production Setup

1. **Build the frontend**
   ```bash
   npm run build
   ```

2. **Configure production environment**
   - Update `.env` files with production values
   - Configure production database
   - Set up reverse proxy (nginx/apache)

3. **Deploy backend**
   ```bash
   # Using PM2
   npm install -g pm2
   pm2 start backend/server.js --name "jewel-pos"
   ```

### Environment Setup Script

Run the automated setup script:
```bash
# Linux/Mac
./setup.sh

# Windows
setup.bat
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Check the troubleshooting section below

## 🔧 Troubleshooting

### Common Issues

**Port 5000 already in use**
```bash
# Kill process using port 5000
lsof -ti:5000 | xargs kill -9
# Or on Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Database connection failed**
- Ensure MySQL is running
- Check credentials in `backend/.env`
- Run `npm run setup-db` to initialize database

**Frontend not loading**
- Clear browser cache
- Check console for errors
- Ensure backend is running on port 5000

### Reset Database
```bash
# Clear all data and start fresh
cd backend
npm run setup-db
```

## 📈 Roadmap

- [ ] Mobile app (React Native)
- [ ] Barcode scanning
- [ ] Email/SMS notifications
- [ ] Advanced reporting dashboard
- [ ] Multi-shop support
- [ ] Payment gateway integration
- [ ] Inventory alerts
- [ ] Customer loyalty program

## 🙏 Acknowledgments

- Built with React, Node.js, and MySQL
- Real-time pricing powered by metals.dev API
- UI components styled with Tailwind CSS
- Icons from Lucide React

---

**Made with ❤️ for jewelry shop owners everywhere**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
