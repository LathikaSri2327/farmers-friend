# Farmer's Friend - Farmer-to-Consumer Direct Marketplace

A full-stack web application connecting farmers directly with consumers, eliminating middlemen and ensuring fair pricing.

## Features

- **Farmer Registration & Product Listing**: Farmers can register and list their agricultural products
- **Consumer Access & Ordering**: Consumers can browse and order products directly from farmers
- **Direct Pricing & Transparency**: Transparent pricing without intermediaries
- **Secure Payment System**: JWT-based authentication and secure transactions
- **User-Friendly Interface**: Responsive design with Bootstrap
- **Admin Dashboard**: Manage users, products, and orders

## Tech Stack

### Frontend
- React.js
- Bootstrap & React-Bootstrap
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcrypt.js

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/farmers-friend
JWT_SECRET=your_jwt_secret_key
```

4. Start MongoDB service

5. Run the server:
```bash
npm start
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## Usage

### For Farmers
1. Register as a farmer
2. Login to your dashboard
3. Add products with details (name, price, quantity, category)
4. Manage your product listings

### For Consumers
1. Register as a consumer
2. Browse available products
3. Place orders with delivery address
4. Track your orders in the dashboard

### For Admin
1. Login with admin credentials
2. View all products and orders
3. Manage order statuses
4. Monitor platform statistics

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Products
- GET `/api/products` - Get all products
- GET `/api/products/:id` - Get product by ID
- POST `/api/products` - Create product (Farmer only)
- PUT `/api/products/:id` - Update product (Farmer only)
- DELETE `/api/products/:id` - Delete product (Farmer only)

### Orders
- POST `/api/orders` - Create order (Consumer only)
- GET `/api/orders` - Get user orders
- PUT `/api/orders/:id` - Update order status

## Project Structure

```
FarmersFriend/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   └── orders.js
│   ├── .env
│   ├── server.js
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Navigation.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Products.js
    │   │   ├── FarmerDashboard.js
    │   │   ├── ConsumerDashboard.js
    │   │   └── AdminDashboard.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control (Farmer/Consumer/Admin)
- Input validation
- Protected routes

## Future Enhancements

- Payment gateway integration
- Real-time order tracking
- Rating and review system
- Image upload for products
- Chat system between farmers and consumers
- Mobile application

## License

MIT License
