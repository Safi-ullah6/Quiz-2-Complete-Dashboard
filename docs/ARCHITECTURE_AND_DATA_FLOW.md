# 🔗 Phase 5 & 6 - Architecture & Data Flow

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT (Frontend - Vite/React)              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                      Navbar Component                     │  │
│  │  - Logo / Links / Admin Menu (Role-based)                │  │
│  │  - Detects admin role from JWT token                     │  │
│  └──────────────────────────────────────────────────────────┘  │
│                           │                                     │
│         ┌─────────────────┼─────────────────┐                  │
│         ▼                 ▼                 ▼                  │
│  ┌────────────┐   ┌──────────────┐  ┌────────────────┐        │
│  │   Login    │   │  Dashboard   │  │ Admin Products │        │
│  └────────────┘   └──────────────┘  └────────────────┘        │
│         │                │                 │                    │
│         │                │                 ├──────┬──────┐      │
│         │                │                 ▼      ▼      ▼      │
│         │                │            ┌────┐  ┌────┐  ┌────┐   │
│         │                │            │Edit│  │Del │  │New │   │
│         │                │            └────┘  └────┘  └────┘   │
│         │                │                 │                    │
│         │                └─────────────────┼────────────────────│
│         │                                  │                    │
│         └──────────────────────────────────┼────────────────────│
│                                            │                    │
│                        Sends JWT Token in Authorization Header  │
│                                            │                    │
└────────────────────────────────────────────┼────────────────────┘
                                             │
                              ┌──────────────┴──────────────┐
                              │ NETWORK REQUEST (HTTP/REST) │
                              └──────────────┬──────────────┘
                                             │
┌────────────────────────────────────────────┼────────────────────┐
│                 SERVER (Express.js/Node)   │                    │
├────────────────────────────────────────────┼────────────────────┤
│                                            ▼                    │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Request Pipeline                      │  │
│  │  1. Receive HTTP Request                                │  │
│  │  2. Extract JWT from Authorization Header               │  │
│  │  3. Verify Token (auth middleware)                       │  │
│  │  4. Check Admin Role (requireAdmin middleware)           │  │
│  │  5. Route to Handler                                     │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  Routes:                                                        │
│  ┌────────────────────────────────────────────────────────┐    │
│  │ GET    /api/products              - List products     │    │
│  │ GET    /api/products/:id           - Get product      │    │
│  │ POST   /api/products               - Create (admin)   │    │
│  │ PUT    /api/products/:id           - Update (admin)   │    │
│  │ DELETE /api/products/:id           - Delete (admin)   │    │
│  ├────────────────────────────────────────────────────────┤    │
│  │ GET    /api/admin/metrics          - Metrics (admin)  │    │
│  │ GET    /api/admin/recent-orders    - Orders (admin)   │    │
│  │ GET    /api/admin/low-stock        - Stock (admin)    │    │
│  └────────────────────────────────────────────────────────┘    │
│                                │                                │
│                                ▼                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                      Models/Services                    │  │
│  │  - Query & process data                                │  │
│  │  - Apply business logic                                │  │
│  │  - Validate input                                      │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                │                                │
│                                ▼                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Database Connection Layer                  │  │
│  │  Mongoose ODM / Mongoose Query Builder                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                │                                │
└────────────────────────────────┼────────────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │                         │
┌───────────────────▼──────────┐  ┌──────────▼─────────────────┐
│      MongoDB Database         │  │  Test/Development Data    │
│  ┌──────────────────────────┐ │  │  (Sample seed data)       │
│  │  Collections:            │ │  │                           │
│  │  - users (3 docs)        │ │  │  Admin: admin@...         │
│  │  - products (12 docs)    │ │  │  Users: john@..., jane@..│
│  │  - orders (5 docs)       │ │  │  Products: 12 items       │
│  │                          │ │  │  Orders: 5 docs          │
│  │  Indexes:                │ │  │                           │
│  │  - _id (primary)         │ │  │  Connection:              │
│  │  - email (unique)        │ │  │  mongodb://user:pass@     │
│  │  - slug (unique)         │ │  │  localhost:27017/db       │
│  └──────────────────────────┘ │  └───────────────────────────┘
└───────────────────────────────┘
```

---

## Data Flow: User Login to Admin Dashboard

```
START
  │
  ▼
User enters credentials (email, password)
  │
  ▼ (POST /api/login)
Server validates email + password with bcrypt
  │
  ├─► Invalid? ──► Return 401 error
  │
  ▼ Valid
Generate JWT token (expires in 7 days)
  │
  ▼
Return token + user data to client
  │
  ▼
Client stores token in localStorage
  │
  ▼
User navigates to /dashboard
  │
  ▼ (PrivateRoute checks token)
Token valid?
  │
  ├─► No ──► Redirect to /login
  │
  ▼ Yes
Is admin?
  │
  ├─► No ──► Show user dashboard
  │
  ▼ Yes (Admin detected)
  │
  ├─► Fetch GET /api/dashboard (with token)
  │   Returns: user info (confirms admin)
  │
  ├─► Fetch GET /api/admin/metrics (with token)
  │   Returns: 8 metrics (product, order, revenue, etc.)
  │
  ├─► Fetch GET /api/admin/recent-orders (with token)
  │   Returns: Last 10 orders with details
  │
  ├─► Fetch GET /api/admin/low-stock (with token)
  │   Returns: Products with stock < 10
  │
  ▼
All data loaded in parallel
  │
  ▼
Dashboard renders with all cards, tables, data
  │
  ▼
User can click "Manage Products"
  │
  ▼ (Navigate to /admin/products)
Frontend fetches GET /api/products
  │
  ▼
Products list displayed in table
  │
  ▼
User clicks "Edit" on a product
  │
  ▼ (Navigate to /admin/products/edit/:id)
Fetch GET /api/products/:id
  │
  ▼
Form populates with product data
  │
  ▼
User modifies data and clicks "Save"
  │
  ▼ (PUT /api/products/:id with token)
Server validates admin role
  │
  ▼
Update product in database
  │
  ▼
Return updated product
  │
  ▼
Redirect to /admin/products
  │
  ▼
Product list refreshes with new data
  │
END
```

---

## Phase 5 Implementation Details

### Frontend Routing Architecture

```
App.jsx
├── Router
│   └── Routes
│       ├── / ─────────────────────────► Home (public)
│       ├── /login ────────────────────► Login (public)
│       ├── /register ─────────────────► Register (public)
│       │
│       ├── /dashboard ───────────────► PrivateRoute
│       │                                └─► Dashboard.jsx
│       │                                    (Admin: Full metrics)
│       │                                    (User: Simple view)
│       │
│       ├── /admin/products ──────────► AdminRoute
│       │                                └─► AdminProducts.jsx
│       │                                    (CRUD list view)
│       │
│       ├── /admin/products/new ──────► AdminRoute
│       │                                └─► AdminProductForm.jsx
│       │                                    (Create mode)
│       │
│       ├── /admin/products/edit/:id ─► AdminRoute
│       │                                └─► AdminProductForm.jsx
│       │                                    (Edit mode)
│       │
│       └── [other routes...]
```

### Navbar Admin Menu Detection

```
Navbar Component
├── On Mount
│   ├── Check localStorage for token
│   └── If exists, fetch /api/dashboard
│
├── Response Handler
│   ├── Extract user.role from response
│   └── Set isAdmin state
│
└── Render
    ├── If isAdmin === true
    │   └── Show "Manage Products" link
    ├── If isAdmin === false
    │   └── Hide "Manage Products" link
    └── Always show "Dashboard" & "Logout" for authenticated users
```

---

## Phase 6: Database Seeding Flow

```
Seed Script Execution: npm run seed
│
├── Connect to MongoDB
│   └── Verify authentication
│
├── Clear existing data
│   ├── db.users.deleteMany({})
│   ├── db.products.deleteMany({})
│   └── db.orders.deleteMany({})
│
├── Create Admin User
│   ├── Email: admin@malefashion.com
│   ├── Password: Hash("Admin@123")
│   ├── Role: "admin"
│   └── Save to db.users
│
├── Create Regular Users (2)
│   ├── john@example.com / User@123
│   ├── jane@example.com / User@123
│   └── Role: "user"
│
├── Create Products (12)
│   ├── Loop through product data
│   ├── Auto-generate slugs
│   ├── Add images, sizes, colors
│   └── Save to db.products
│
├── Create Orders (5)
│   ├── Link to sample users
│   ├── Add multiple products per order
│   ├── Set random status
│   ├── Calculate totals
│   └── Save to db.orders
│
├── Log Summary
│   ├── Total users created: 3
│   ├── Total products created: 12
│   ├── Total orders created: 5
│   └── Success message
│
└── Exit Process
    └── Process.exit(0)
```

---

## API Request/Response Cycle

### Example 1: Get Admin Metrics

```
CLIENT REQUEST:
┌─────────────────────────────────────────┐
│ GET /api/admin/metrics                  │
│ Headers: {                              │
│   Authorization: "Bearer <JWT_TOKEN>",  │
│   Content-Type: "application/json"      │
│ }                                       │
└─────────────────────────────────────────┘
           │
           ▼
SERVER PROCESSING:
┌─────────────────────────────────────────┐
│ 1. Extract token from header            │
│ 2. Verify token signature               │
│ 3. Check token expiration               │
│ 4. Extract user ID from token payload   │
│ 5. Verify user exists and is admin      │
│ 6. Execute aggregation queries:         │
│    - Count products                     │
│    - Count orders                       │
│    - Sum revenue                        │
│    - Count today's orders               │
│    - Count low stock items              │
│    - Count pending orders               │
│ 7. Format response object               │
└─────────────────────────────────────────┘
           │
           ▼
SERVER RESPONSE:
┌─────────────────────────────────────────┐
│ Status: 200 OK                          │
│ Content-Type: application/json          │
│ Body: {                                 │
│   "totalProducts": 12,                  │
│   "totalOrders": 5,                     │
│   "totalRevenue": 1234.56,              │
│   "totalUsers": 3,                      │
│   "todayOrders": 2,                     │
│   "todayRevenue": 123.45,               │
│   "lowStockCount": 4,                   │
│   "pendingOrders": 1                    │
│ }                                       │
└─────────────────────────────────────────┘
           │
           ▼
CLIENT RECEIVES:
┌─────────────────────────────────────────┐
│ Parse JSON response                     │
│ Update state with metrics               │
│ Re-render Dashboard component           │
│ Display metric cards with data          │
└─────────────────────────────────────────┘
```

### Example 2: Create Product

```
CLIENT REQUEST:
┌──────────────────────────────────────────────┐
│ POST /api/products                           │
│ Headers: {                                   │
│   Authorization: "Bearer <JWT_TOKEN>",       │
│   Content-Type: "application/json"           │
│ }                                            │
│ Body: {                                      │
│   "title": "New Shirt",                      │
│   "description": "Nice shirt",               │
│   "category": "shirts",                      │
│   "price": 49.99,                            │
│   "stock": 20,                               │
│   "images": ["https://..."],                 │
│   "sizes": ["S", "M", "L"],                  │
│   "colors": ["Red", "Blue"],                 │
│   "featured": true                           │
│ }                                            │
└──────────────────────────────────────────────┘
              │
              ▼
SERVER PROCESSING:
┌──────────────────────────────────────────────┐
│ 1. auth middleware - verify JWT              │
│ 2. requireAdmin middleware - check role      │
│ 3. Validate request body:                    │
│    ✓ title required                          │
│    ✓ price required                          │
│    ✓ category valid                          │
│ 4. Auto-generate slug from title             │
│ 5. Check slug uniqueness                     │
│ 6. Create Product document                   │
│ 7. Save to MongoDB                           │
│ 8. Return created product with _id           │
└──────────────────────────────────────────────┘
              │
              ▼
SERVER RESPONSE:
┌──────────────────────────────────────────────┐
│ Status: 201 Created                          │
│ Body: {                                      │
│   "_id": "ObjectId(...)",                    │
│   "title": "New Shirt",                      │
│   "slug": "new-shirt",                       │
│   "price": 49.99,                            │
│   "category": "shirts",                      │
│   "stock": 20,                               │
│   "featured": true,                          │
│   "createdAt": "2025-12-01T...",             │
│   "updatedAt": "2025-12-01T..."              │
│ }                                            │
└──────────────────────────────────────────────┘
              │
              ▼
CLIENT RECEIVES:
┌──────────────────────────────────────────────┐
│ Check response status (201)                  │
│ Parse JSON response                          │
│ Show success message                         │
│ Redirect to /admin/products                  │
│ Fetch product list to show new item          │
└──────────────────────────────────────────────┘
```

---

## Security Flow

```
                    ┌─────────────────────┐
                    │   User Logs In      │
                    └──────────┬──────────┘
                              │
                    ┌─────────▼──────────┐
                    │ Server validates   │
                    │ credentials        │
                    └──────────┬──────────┘
                              │
                    ┌─────────▼──────────────────┐
                    │ Generate JWT token        │
                    │ Secret: JWT_SECRET env    │
                    │ Expires: 7 days           │
                    └──────────┬──────────────────┘
                              │
                    ┌─────────▼──────────────────┐
                    │ Client stores in          │
                    │ localStorage              │
                    └──────────┬──────────────────┘
                              │
              ┌───────────────┴───────────────┐
              │                               │
    ┌─────────▼──────────┐        ┌─────────▼──────────┐
    │ Every API Call:    │        │ Navigation:        │
    │                    │        │                    │
    │ 1. Read token      │        │ 1. PrivateRoute    │
    │ 2. Add header      │        │    checks token    │
    │ 3. Send request    │        │                    │
    └─────────┬──────────┘        │ 2. AdminRoute      │
              │                  │    checks role     │
    ┌─────────▼──────────────────▼──────────────────┐
    │ Server Receives Request                       │
    │                                               │
    │ 1. Extract token from Authorization header   │
    │ 2. Verify token signature (using secret)     │
    │ 3. Check expiration                          │
    │ 4. Decode to get user ID                     │
    │ 5. Fetch user from database                  │
    │                                               │
    │ ──► If invalid/expired ──► 401 Unauthorized  │
    │ ──► If valid, continue                       │
    │                                               │
    │ 6. Check route requires admin                │
    │ 7. Check user.role === "admin"               │
    │                                               │
    │ ──► If not admin ──► 403 Forbidden           │
    │ ──► If admin, continue ──► Execute route     │
    └─────────────────────────────────────────────┘
```

---

## Component Interaction Map

```
                          ┌──────────────────┐
                          │   Navbar.jsx     │
                          │  - Role detection│
                          │  - Menu display  │
                          └────────┬─────────┘
                                   │
                    ┌──────────────┼──────────────┐
                    │              │              │
          ┌─────────▼────────┐    │    ┌────────▼─────────┐
          │  Login.jsx       │    │    │ Dashboard.jsx    │
          │  - Auth form     │    │    │ - Metrics cards  │
          │  - Store token   │    │    │ - Recent orders  │
          └────────┬─────────┘    │    │ - Low stock      │
                   │              │    └────────┬─────────┘
                   │              │            │
                   │    ┌─────────▼──────┐    │
                   │    │ PrivateRoute   │    │
                   │    │ - Check token  │    │
                   │    └─────────┬──────┘    │
                   │              │            │
                   │    ┌─────────▼──────────▼─────────┐
                   │    │      AdminRoute              │
                   │    │ - Check admin role           │
                   │    │ - Protect /admin/* routes    │
                   │    └─────────┬────────────────────┘
                   │              │
                   └──────────────┼──────────────┬──────────────┐
                                  │              │              │
                        ┌─────────▼────────┐    │    ┌────────▼─────────┐
                        │AdminProducts.jsx │    │    │AdminProductForm  │
                        │ - Product list   │    │    │ - Create/Edit    │
                        │ - Edit/Delete    │    │    │ - Form validation│
                        └──────────────────┘    │    └──────────────────┘
                                                │
                                    ┌───────────▼──────────┐
                                    │ App.jsx Routes      │
                                    │ - Route definitions │
                                    └────────────────────┘
```

---

## Data Model Relationships

```
┌─────────────────┐
│     User        │
├─────────────────┤
│ _id (ObjectId)  │ ◄────────────┐
│ name            │              │
│ email (unique)  │              │
│ password        │              │ References in Order
│ role (admin)    │              │
│ createdAt       │              │
└─────────────────┘              │
         ▲                        │
         │                        │
         │              ┌─────────┴──────────┐
         │              │                    │
         │              ▼                    │
         │         ┌─────────────────┐      │
         │         │     Order       │      │
         │         ├─────────────────┤      │
         │         │ _id (ObjectId)  │      │
         │         │ orderNumber     │      │
         │         │ user (ref User) ├──────┘
         │         │ products []     │      ┌─────────────────┐
         │         │ totalAmount     ├─────►│   Product       │
         │         │ status          │      ├─────────────────┤
         │         │ createdAt       │      │ _id (ObjectId)  │
         └─────────┤ updatedAt       │      │ title           │
                   └─────────────────┘      │ slug (unique)   │
                                            │ description     │
                   ┌─────────────────┐      │ category        │
                   │ OrderProducts   │      │ price           │
                   ├─────────────────┤      │ images[]        │
                   │ product (ref)   ├─────►│ stock           │
                   │ quantity        │      │ sizes[]         │
                   │ price           │      │ colors[]        │
                   └─────────────────┘      │ featured        │
                                            │ createdAt       │
                                            │ updatedAt       │
                                            └─────────────────┘
```

---

## State Management Flow

```
Frontend State Tree:

App
├── User (from localStorage)
│   ├── id
│   ├── name
│   ├── email
│   └── role
│
├── Dashboard State
│   ├── metrics
│   ├── recentOrders[]
│   ├── lowStock[]
│   └── loading/error
│
├── AdminProducts State
│   ├── products[]
│   ├── selectedProduct (for edit)
│   └── loading/error
│
└── AdminProductForm State
    ├── form (title, description, etc.)
    ├── isEdit (boolean)
    ├── loading
    └── error
```

---

## Complete Data Flow Summary

```
1. USER AUTHENTICATION
   Login → JWT Generated → Stored in localStorage → Can access protected routes

2. NAVIGATION
   Route Check → PrivateRoute? → Check token → AdminRoute? → Check role
   
3. DASHBOARD LOAD
   Get user → Get metrics → Get orders → Get low stock → Display all

4. PRODUCT MANAGEMENT
   List → Edit → Save → Update DB → Refresh List

5. PERMISSIONS ENFORCEMENT
   Token in header → Server validates → Check role → Allow/Deny operation
```

---

**This architecture ensures**:
✅ Role-based access control
✅ Secure authentication
✅ Clean separation of concerns
✅ Scalable design
✅ Real-time data updates
✅ Error handling at each level

