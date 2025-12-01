# 🚀 Male Fashion Admin System - Quick Start Guide

## Current Status
✅ **FULLY OPERATIONAL** - All features implemented and tested

---

## Access URLs

### Frontend Application:
- **URL**: http://localhost:5174/
- **Fallback**: http://localhost:5173/

### Backend API:
- **Base URL**: http://localhost:4000/api

---

## 🔐 Login Credentials

### Admin Account (Full Access):
```
Email:    admin@malefashion.com
Password: Admin@123
Role:     Admin
```

### Regular User Account (Demo):
```
Email:    john@example.com
Password: User@123
Role:     User
```

---

## 📋 Admin Features Available

### 1. Dashboard (`/dashboard`)
After logging in as admin, access:
- **📊 Metrics Panel** (8 cards):
  - Total Products: 12
  - Total Orders: 5
  - Total Revenue: $XXX.XX
  - Total Users: 3
  - Today's Orders: X
  - Today's Revenue: $XXX.XX
  - Low Stock Items: X
  - Pending Orders: X

- **📦 Recent Orders** (Last 10):
  - Order number, customer, items, total, status, date
  - Color-coded status badges

- **⚠️ Low Stock Alerts** (Products < 10 units):
  - Product name, category, stock level, price
  - Highlighted in red if critical (< 5)

- **⚡ Quick Actions**:
  - Add New Product
  - View All Products

### 2. Manage Products (`/admin/products`)
- View all 12 sample products in table format
- **Columns**: Image, Title, Category, Price, Stock, Actions
- **Actions**:
  - ✏️ **Edit**: Modify product details
  - 🗑️ **Delete**: Remove product (with confirmation)
- **Create New**: Button to add new products

### 3. Create/Edit Product (`/admin/products/new` or `/admin/products/edit/:id`)
**Form Fields**:
- Title (required)
- Description (textarea)
- Category (shirts, pants, shoes, accessories)
- Price (required)
- Stock (required)
- Featured (checkbox)
- Images (comma-separated URLs)
- Sizes (comma-separated, e.g., S,M,L,XL)
- Colors (comma-separated)

**Functionality**:
- ✅ Form validation
- ✅ Auto-save on submit
- ✅ Edit existing products
- ✅ Error handling
- ✅ Cancel button

---

## 🧪 Testing Scenarios

### Scenario 1: View Dashboard Metrics
1. Login as: `admin@malefashion.com` / `Admin@123`
2. Navigate to `/dashboard`
3. **Expected**: See all 8 metric cards with real data
4. **Expected**: See 5 recent orders in table
5. **Expected**: See low stock alerts

### Scenario 2: Create New Product
1. Login as admin
2. Click "Add New Product" or go to `/admin/products/new`
3. Fill in form:
   - Title: "Test Product"
   - Description: "Test description"
   - Category: "shirts"
   - Price: 49.99
   - Stock: 20
   - Images: https://via.placeholder.com/300?text=Test
   - Sizes: S,M,L
   - Colors: Red,Blue
4. Click "Save"
5. **Expected**: Redirected to `/admin/products`
6. **Expected**: New product appears in list

### Scenario 3: Edit Product
1. Go to `/admin/products`
2. Click "Edit" on any product
3. Modify any field (e.g., price, stock)
4. Click "Save"
5. **Expected**: Product updated and list refreshed

### Scenario 4: Delete Product
1. Go to `/admin/products`
2. Click "Delete" on any product
3. Confirm deletion
4. **Expected**: Product removed from list

### Scenario 5: User vs Admin Permissions
1. **As Admin**:
   - See "Manage Products" in navbar
   - Can access `/admin/products`
   - Can see dashboard metrics
   
2. **As Regular User** (john@example.com):
   - NO "Manage Products" in navbar
   - Cannot access `/admin/products` (redirected)
   - Dashboard shows user-only view

---

## 📊 Sample Data Included

### Products (12 total):
| Category | Count | Examples |
|----------|-------|----------|
| Shirts | 3 | Classic White Shirt, Black T-Shirt, Navy Polo |
| Pants | 2 | Slim Fit Black Jeans, Khaki Chino Pants |
| Shoes | 3 | White Sneakers, Black Loafers, Brown Sneakers |
| Accessories | 4 | Leather Belt, Sunglasses, Scarf, Cap |

### Price Range: $24.99 - $139.99
### Stock Levels: 2 - 50 units
### Featured Products: 5 marked

### Orders: 5 total
- Various statuses: pending, processing, shipped, delivered, cancelled
- Dates: Last 30 days
- Products: Mix of sample items

---

## 🔧 Backend API Endpoints

### Products
```
GET    /api/products                    - List all products
GET    /api/products/:id                - Get single product
POST   /api/products                    - Create product (admin)
PUT    /api/products/:id                - Update product (admin)
DELETE /api/products/:id                - Delete product (admin)
```

### Admin Dashboard
```
GET    /api/admin/metrics               - Get dashboard metrics (admin)
GET    /api/admin/recent-orders         - Get recent orders (admin)
GET    /api/admin/low-stock             - Get low stock products (admin)
GET    /api/admin/sales-chart           - Get sales data (admin)
```

### Authentication
```
POST   /api/register                    - Register new user
POST   /api/login                       - Login user
GET    /api/dashboard                   - Get user data (protected)
```

---

## 📁 Project Structure

```
malefashion/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── admin.js
│   │   ├── dashboard.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── requireRole.js
│   ├── scripts/
│   │   ├── seed.js          ← Seed script
│   ├── .env                 ← Environment config
│   ├── index.js
│   ├── package.json
│
├── src/
│   ├── pages/
│   │   ├── Dashboard.jsx    ← Admin dashboard
│   │   ├── AdminProducts.jsx
│   │   ├── AdminProductForm.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   ├── components/
│   │   ├── Navbar.jsx       ← Admin menu
│   │   ├── AdminRoute.jsx   ← Admin protection
│   │   ├── PrivateRoute.jsx
│   ├── App.jsx              ← Routes
│
├── docs/
│   ├── Phase-5-6-Completion-Report.md
```

---

## 🛠️ Common Tasks

### Restart Backend:
```bash
cd server
npm run dev
```

### Restart Frontend:
```bash
npm run dev
```

### Reseed Database:
```bash
cd server
npm run seed
```

### View Database (MongoDB):
```bash
mongosh
use male-fashion
db.products.find()
db.orders.find()
db.users.find()
```

---

## ⚡ Quick Tips

1. **Forgot admin password?** Re-run seed script:
   ```bash
   npm run seed
   ```

2. **Products not showing?** Check:
   - MongoDB is running
   - Backend server is running on port 4000
   - Check browser console for API errors

3. **Can't login?** Verify:
   - Email is correct: `admin@malefashion.com`
   - Password is correct: `Admin@123`
   - Backend is running

4. **Want more test data?** Edit `server/scripts/seed.js` and re-run:
   ```bash
   npm run seed
   ```

---

## 📝 Notes

- All passwords are hashed with bcrypt
- JWT tokens expire after 7 days
- Images use placeholder.com for demo purposes
- MongoDB requires authentication (user: malefashion_user)
- Admin features are protected by requireAdmin middleware
- All API calls require Authorization header with JWT token

---

## ✅ Completed Features

✅ User Authentication (Register/Login)
✅ Role-Based Access Control (Admin/User)
✅ Complete Product CRUD Operations
✅ Product Filtering & Search
✅ Admin Dashboard with Metrics
✅ Recent Orders Display
✅ Low Stock Alerts
✅ Form Validation
✅ Error Handling
✅ Responsive Design
✅ Database Seeding
✅ JWT Authentication
✅ MongoDB Integration

---

## 🎯 Next Development Steps (Optional)

1. Add file upload for product images
2. Implement order management interface
3. Add sales charts/graphs
4. Implement email notifications
5. Add admin activity logging
6. Implement inventory audit trail
7. Add product reviews/ratings
8. Implement discount codes

---

**System Status**: 🟢 FULLY OPERATIONAL & READY FOR USE

Happy coding! 🚀
