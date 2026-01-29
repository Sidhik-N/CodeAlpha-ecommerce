# Quick Start Guide - LUXE E-Commerce

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
Open your terminal in the project folder and run:
```bash
npm install
```

### Step 2: Start the Server
```bash
npm start
```

### Step 3: Open in Browser
Navigate to: **http://localhost:3000**

---

## ✨ Test the Application

### Create an Account
1. Click **Login** in the navigation
2. Click **Register** 
3. Enter your details:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123

### Shop Products
1. Browse the product grid on the home page
2. Click any product to see details
3. Select quantity and click **Add to Cart**

### Complete a Purchase
1. Click **Cart** button (top right)
2. Review your items
3. Click **Proceed to Checkout**
4. Fill in shipping information
5. Click **Place Order**

### View Your Orders
1. Click **Orders** in the navigation
2. See your order history

---

## 🎨 Features Included

✅ User Registration & Login
✅ JWT Authentication  
✅ Product Catalog with 8 sample products
✅ Product Detail Pages
✅ Shopping Cart (persistent)
✅ Checkout & Order Processing
✅ Order History
✅ Stock Management
✅ Responsive Design

---

## 📝 Sample User Credentials

After registering, you can use these test accounts:
- Create your own during registration
- Or use the registration form to create test accounts

---

## 🛠 Technology Stack

**Backend:** Node.js, Express, bcryptjs, JWT
**Frontend:** Vanilla JavaScript, HTML5, CSS3
**Design:** Custom modern aesthetic with Fraunces & DM Sans fonts

---

## 🔧 Configuration

### Change Server Port
Edit `server.js`, line 7:
```javascript
const PORT = 3000; // Change to your preferred port
```

### Update JWT Secret
Edit `server.js`, line 8:
```javascript
const JWT_SECRET = 'your-secret-key'; // Use a strong secret in production
```

---

## 📦 Project Structure

```
ecommerce-site/
├── server.js          # Backend API server
├── package.json       # Dependencies
├── public/
│   ├── index.html    # Frontend UI
│   └── app.js        # Frontend logic
└── README.md         # Full documentation
```

---

## 🎯 Next Steps

1. **Add a Database:** Replace in-memory storage with MongoDB/PostgreSQL
2. **Payment Gateway:** Integrate Stripe or PayPal
3. **Email Service:** Add order confirmations
4. **Admin Panel:** Build product management interface
5. **Search & Filters:** Enhance product discovery

---

## 💡 Tips

- Cart persists in localStorage (won't lose items on refresh)
- All passwords are hashed with bcrypt
- JWT tokens expire after 7 days
- Stock decreases automatically on purchase
- Responsive design works on mobile devices

---

## ❗ Troubleshooting

**Port already in use?**
- Change PORT in server.js to 3001 or another port

**Dependencies not installing?**
- Make sure you have Node.js v14+ installed
- Try: `npm cache clean --force` then `npm install`

**Can't place order?**
- Make sure you're logged in
- Check that items are in stock

---

For complete documentation, see **README.md**

Happy coding! 🎉
