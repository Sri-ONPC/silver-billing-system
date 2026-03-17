# Archana Jewel Palace Backend API

Backend API for the Archana Jewel Palace Silver Jewellery Billing System built with Node.js, Express, and MySQL.

## Features

- RESTful API for managing products, invoices, and customers
- MySQL database integration
- Invoice generation with customer and item details
- Daily and monthly sales reports
- CORS enabled for frontend integration

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Installation

1. **Clone the repository and navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the backend directory with the following content:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=archana_jewel_palace
   DB_PORT=3306
   PORT=5000
   ```

4. **Set up MySQL database:**
   Make sure MySQL server is running, then run:
   ```bash
   npm run setup-db
   ```
   This will create the database, tables, and insert sample products.

## Running the Server

**Development mode (with nodemon):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on port 5000 (or the port specified in .env).

## API Endpoints

### Products
- `GET /api/products` - Get all products

### Invoices
- `POST /api/invoice` - Create a new invoice

**Request Body for POST /api/invoice:**
```json
{
  "customer": {
    "name": "John Doe",
    "phone": "9876543210",
    "address": "123 Main St, City"
  },
  "items": [
    {
      "name": "Classic Silver Band Ring",
      "weight": 6,
      "quantity": 2,
      "makingCharges": 250
    }
  ],
  "subtotal": 1816.00,
  "gst": 54.48,
  "total": 1870.48,
  "silverRate": 261.00,
  "paymentMethod": "Cash"
}
```

### Reports
- `GET /api/reports/daily?date=2024-01-15` - Get daily sales report
- `GET /api/reports/monthly?month=2024-01` - Get monthly sales report

### Health Check
- `GET /api/health` - Check API status

## Database Schema

### Tables

1. **customers**
   - id (Primary Key)
   - name
   - phone
   - address
   - created_at

2. **invoices**
   - id (Primary Key)
   - invoice_number (Unique)
   - customer_id (Foreign Key)
   - subtotal
   - gst
   - total
   - silver_rate
   - payment_method
   - status
   - created_at

3. **invoice_items**
   - id (Primary Key)
   - invoice_id (Foreign Key)
   - product_name
   - weight
   - quantity
   - making_charges
   - unit_price
   - total_price

4. **products**
   - id (Primary Key)
   - name
   - category
   - weight
   - making_charges
   - image_url
   - description
   - created_at

## Frontend Integration

The backend is designed to work with the React frontend. Make sure to update the API base URL in your frontend configuration to point to `http://localhost:5000/api`.

## Error Handling

The API includes proper error handling and returns appropriate HTTP status codes:
- 200: Success
- 400: Bad Request
- 500: Internal Server Error

## License

This project is part of the Archana Jewel Palace billing system.