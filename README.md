<<<<<<< HEAD
## E‑Commerce System (Node/Express, React, MongoDB)

This project is a production-ready e‑commerce system with:
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT auth, bcrypt, recommendation logic, cart + orders.
- **Frontend**: React with hooks, Axios, clean UI for real user flows.

### High-Level Architecture

- **Frontend (React)**: SPA that talks to the backend via JSON APIs.
- **Backend (Node + Express)**:
  - Auth: signup, login, JWT-based auth, bcrypt password hashing.
  - Product module: CRUD for products (admin only for create/delete).
  - Search + filtering: query params for price range, category, rating, text search.
  - Cart: stored per-user in DB.
  - Orders: place order from cart, track basic status.
  - Recommendations: simple rule-based and behavior-based logic combining user preferences and browsing history.
- **Database (MongoDB)**:
  - `User`: name, email, passwordHash, age, preferences, browsing history.
  - `Product`: name, price, category, rating, images.
  - `Order`: userId, products, totalPrice, status.
  - `Cart`: userId, items with product, quantity, price snapshot.

### Project Structure

- `server/` – Express API
- `client/` – React frontend

### Getting Started

1. Install **Node.js 18+** and run **MongoDB** locally, or use **MongoDB Atlas**.

2. Backend (Express API)
   - `cd server`
   - `npm install`
   - Copy env file:
     - Create `server/.env` from `server/.env.example`
   - (Optional) Seed demo data (admin + products):
     - `npm run seed`
   - Run API:
     - `npm run dev`
   - Health check:
     - `GET http://localhost:8080/health`

3. Frontend (React)
   - `cd client`
   - `npm install`
   - Create `client/.env` from `client/.env.example` (set `VITE_API_BASE_URL`)
   - Run:
     - `npm run dev`
   - Open:
     - `http://localhost:5173`

### Default Demo Admin (from seed)

- **Email**: `admin@example.com`
- **Password**: `Password123!`

### API (Backend) Routes

- **Auth**
  - `POST /api/auth/signup`
  - `POST /api/auth/login`
  - `GET /api/auth/me` (JWT)
- **Products**
  - `GET /api/products` (search + filtering via query params)
  - `GET /api/products/:id` (tracks browsing history when JWT provided)
  - `POST /api/products` (admin)
  - `DELETE /api/products/:id` (admin)
- **Cart** (JWT)
  - `GET /api/cart`
  - `POST /api/cart/items`
  - `PATCH /api/cart/items/:itemId`
  - `DELETE /api/cart/items/:itemId`
- **Orders** (JWT)
  - `GET /api/orders`
  - `POST /api/orders` (checkout)
- **Recommendations** (JWT)
  - `GET /api/recommendations`

### Deployment (Production)

#### MongoDB Atlas
- Create a cluster and database user.
- Add your Render service IPs / allow list as needed.
- Copy the connection string as `MONGODB_URI`.

#### Backend → Render
- Create a **Web Service** from your repo.
- **Root directory**: `server`
- **Build command**: `npm install`
- **Start command**: `npm start`
- **Environment variables**:
  - `MONGODB_URI` = your Atlas connection string
  - `JWT_SECRET` = strong random secret
  - `CORS_ORIGIN` = your Vercel frontend URL (example: `https://your-app.vercel.app`)
  - `NODE_ENV` = `production`
  - `PORT` is set by Render automatically (the code already supports it)

#### Frontend → Vercel
- Import the repo.
- **Root directory**: `client`
- **Framework**: Vite (auto-detected)
- **Environment variables**:
  - `VITE_API_BASE_URL` = your Render backend URL (example: `https://your-backend.onrender.com`)


=======
# Smart_Ecommerce
>>>>>>> 049fe556d8d3a01a3aa4c677fd8aa1ec9cb6d54e
