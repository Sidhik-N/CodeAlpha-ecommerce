# LUXE E-Commerce Website

A full-stack e-commerce website with a modern, distinctive design and complete backend functionality.

## Features

### ✅ Implemented Features

1. **User Authentication**
   - User registration with password hashing (bcrypt)
   - User login with JWT authentication
   - Secure session management with HTTP-only cookies
   - Protected routes and API endpoints

2. **Product Management**
   - Product listing with grid layout
   - Product detail pages with image and description
   - Category filtering
   - Stock tracking
   - Product search capability

3. **Shopping Cart**
   - Add/remove items
   - Quantity adjustment
   - Persistent cart (localStorage)
   - Real-time cart count display
   - Cart total calculation

4. **Order Processing**
   - Checkout flow with shipping information
   - Order placement with authentication check
   - Order history page
   - Stock reduction on purchase
   - Order status tracking

5. **Backend API**
   - RESTful API with Express.js
   - JWT-based authentication
   - In-memory data storage (easily replaceable with database)
   - CORS enabled
   - Input validation and error handling

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cookie-parser** - Cookie handling
- **cors** - Cross-origin resource sharing

### Frontend
- **Vanilla JavaScript** - No framework dependencies
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **Fraunces & DM Sans** - Google Fonts

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Navigate to project directory**
   ```bash
   cd ecommerce-site
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Access the application**
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user
- `GET /api/user` - Get current user (protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product

### Orders
- `POST /api/orders` - Create new order (protected)
- `GET /api/orders` - Get user's orders (protected)
- `GET /api/orders/:id` - Get single order (protected)

## Usage Guide

### For Customers

1. **Browse Products**
   - View all products on the home page
   - Click on any product to see details

2. **Add to Cart**
   - Click on a product to open details
   - Select quantity
   - Click "Add to Cart"

3. **Register/Login**
   - Click "Login" in the navigation
   - Choose "Register" if you're a new user
   - Fill in your details and submit

4. **Checkout**
   - Click "Cart" to review items
   - Click "Proceed to Checkout"
   - Enter shipping information
   - Place your order

5. **View Orders**
   - Click "Orders" in the navigation (after login)
   - See all your past orders

## Project Structure

```
ecommerce-site/
├── server.js              # Express backend server
├── package.json           # Project dependencies
├── public/                # Frontend files
│   ├── index.html        # Main HTML file
│   └── app.js            # Frontend JavaScript
└── README.md             # This file
```

## Design Features

- **Bold Typography** - Using Fraunces (display) and DM Sans (body)
- **Sophisticated Color Palette** - Cream, sage, and vibrant orange accent
- **Smooth Animations** - CSS transitions and keyframe animations
- **Responsive Design** - Mobile-first approach
- **Modal System** - For product details, cart, and checkout
- **Form Validation** - Client and server-side validation

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- HTTP-only cookies
- Protected API routes
- Input validation
- CORS configuration

## Customization

### Change JWT Secret
In `server.js`, update the `JWT_SECRET` constant:
```javascript
const JWT_SECRET = 'your-secure-secret-key-here';
```

### Add More Products
In `server.js`, add items to the `products` array:
```javascript
const products = [
  {
    id: 9,
    name: 'Your Product',
    price: 99.99,
    description: 'Product description',
    image: 'https://image-url.com',
    category: 'Category',
    stock: 10
  }
];
```

### Database Integration
Replace the in-memory arrays with database queries:
- Use MongoDB with Mongoose
- Use PostgreSQL with pg or Sequelize
- Use MySQL with mysql2

### Email Notifications
Add email service (e.g., SendGrid, Nodemailer) for:
- Order confirmations
- Password resets
- Shipping updates

## Future Enhancements

- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Product search and filtering
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Password reset
- [ ] Order tracking
- [ ] Multiple product images
- [ ] Related products suggestions

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, change the PORT in `server.js`:
```javascript
const PORT = 3001; // or any available port
```

### CORS Issues
Ensure the frontend is served from the same domain or update CORS settings:
```javascript
app.use(cors({ 
  origin: 'http://your-frontend-domain.com',
  credentials: true 
}));
```

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create an issue in the repository.
