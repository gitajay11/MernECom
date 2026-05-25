# ShopMERN - Full-Stack E-Commerce

Modern MERN-stack e-commerce app with React + Vite + Tailwind on the front-end, Express + MongoDB + JWT on the back-end. Includes catalog, search/filter/sort, cart, wishlist, reviews, mock checkout, order history, and a full admin dashboard.

## Stack

- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, bcrypt
- **Frontend**: React 18 + Vite, Tailwind CSS, Redux Toolkit, React Router v6, Axios, React Hot Toast, React Icons

## Prerequisites

- Node.js 18+
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or set `MONGO_URI`)

## Quick Start

```powershell
# 1. From the project root, install everything
cd C:\Users\ZD337XG\mern-ecommerce
npm install
npm run install:all

# 2. Configure environment
copy server\.env.example server\.env
copy client\.env.example client\.env

# 3. Seed the database (creates admin + sample products)
npm run seed

# 4. Run both server (5000) and client (3000) together
npm run dev
```

Open <http://localhost:3000>.

## Demo Accounts

| Role  | Email               | Password   |
| ----- | ------------------- | ---------- |
| Admin | admin@example.com   | admin123   |
| User  | john@example.com    | 123456     |
| User  | jane@example.com    | 123456     |

## Features

- Product catalog with keyword search, category/brand/price/rating filters, sort, pagination
- Featured products on homepage
- Product detail page with reviews, ratings, image, stock status
- Wishlist (persisted to localStorage + synced to user account on backend)
- Cart with quantity management
- Checkout flow: Sign In → Shipping → Payment → Place Order
- Mock payment (no real card processing)
- Order history per user
- Admin dashboard with KPIs and recent orders
- Admin CRUD for products, view all orders/users, delete users, mark orders delivered
- JWT-based auth, protected/admin routes
- Tailwind-powered modern UI

## Project Structure

```
mern-ecommerce/
  server/
    config/db.js
    controllers/
    data/        (seed data)
    middleware/
    models/
    routes/
    utils/
    seeder.js
    server.js
  client/
    src/
      components/
      pages/
        admin/
      store/slices/
      utils/
    index.html
    vite.config.js
  package.json   (root - runs both)
```

## API Overview

- `POST /api/users/login`
- `POST /api/users` (register)
- `GET/PUT /api/users/profile`
- `POST /api/users/wishlist/:productId`
- `GET/POST /api/products` (search, filter, sort, pagination)
- `GET /api/products/featured`, `/filters`, `/:id`
- `POST /api/products/:id/reviews`
- `POST/GET /api/orders`, `GET /api/orders/myorders`, `GET/PUT /api/orders/:id`, `/pay`, `/deliver`

## Scripts

- `npm run dev` – run server + client together
- `npm run server` – server only
- `npm run client` – client only
- `npm run seed` – import sample data
- `npm run seed:destroy` – wipe the DB
