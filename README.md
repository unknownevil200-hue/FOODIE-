# Food Delivery Web Application

A full-stack food delivery application built with React.js, Node.js, Express.js, and MongoDB.

## Features

### Authentication System
- User registration and login
- JWT-based authentication
- Password encryption with bcrypt
- Protected routes

### Product Menu
- Display food items with image, name, price, and category
- Dynamic data from backend
- Category-based filtering

### Search & Filter
- Search food items by name
- Filter by category, price range, and ratings

### Cart System
- Add to cart functionality
- Update quantity
- Remove items
- Show total price dynamically

### Order Summary
- Display selected items, total price, taxes, delivery charges
- Confirm order button

### Payment Integration (Mock)
- Options: Cash on Delivery, UPI, Card
- Simulate payment success/failure

### Order Management
- Save orders in database
- Show user order history
- Admin can view all orders

### Order Status Tracking
- Status: Placed → Preparing → Out for Delivery → Delivered
- Update status dynamically

### Delivery Tracking (Basic)
- Show current status or progress bar

### Reviews & Ratings
- Users can rate and review products
- Display average rating

### Auto Bill Generation
- Generate bill after order confirmation
- Show item breakdown, taxes, total

### UI/UX
- Responsive design
- Clean and modern layout
- Navbar, footer, loading states

## Tech Stack

- **Frontend**: React.js with CSS
- **Backend**: Node.js with Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Password Hashing**: bcryptjs

## Installation

### Prerequisites
- Node.js
- MongoDB
- npm or yarn

### Backend Setup
1. Navigate to the backend directory:
   ```
   cd backend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start MongoDB service
4. Seed the database:
   ```
   node seed.js
   ```
5. Start the backend server:
   ```
   npm start
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```
   cd frontend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm run dev
   ```

## API Endpoints

### User Routes
- `POST /api/user/register` - Register a new user
- `POST /api/user/login` - Login user

### Food Routes
- `POST /api/food/add` - Add food item (admin)
- `GET /api/food/list` - Get all food items
- `POST /api/food/remove` - Remove food item (admin)
- `GET /api/food/search` - Search food items
- `GET /api/food/filter` - Filter food items
- `POST /api/food/review` - Add review to food item

### Cart Routes
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/remove` - Remove item from cart
- `POST /api/cart/get` - Get user cart

### Order Routes
- `POST /api/order/place` - Place order
- `POST /api/order/userorders` - Get user orders
- `GET /api/order/list` - Get all orders (admin)
- `POST /api/order/status` - Update order status (admin)

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  cartData: Object (default: {})
}
```

### Food Model
```javascript
{
  name: String,
  description: String,
  price: Number,
  image: String,
  category: String,
  rating: Number (default: 0),
  reviews: [{ user: String, rating: Number, comment: String }]
}
```

### Order Model
```javascript
{
  userId: String,
  items: Array,
  amount: Number,
  address: Object,
  status: String (default: 'Food Processing'),
  date: Date (default: Date.now),
  payment: Boolean (default: false)
}
```

## Usage

1. Register or login to access the application
2. Browse food items by category
3. Add items to cart
4. Proceed to checkout
5. Enter delivery information
6. Place order
7. Track order status

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.