# Veggie Mart - Backend

Simple Express + MongoDB + JWT backend for student practice.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` (already set up):
   - `PORT=5000`
   - `MONGO_URI=mongodb://127.0.0.1:27017/veggie_mart`
   - `JWT_SECRET=veggie_mart_jwt_secret_2026`
   - `CLIENT_URL=http://localhost:5173`
3. Start the server:
   ```bash
   npm start
   ```
   A default admin is seeded automatically: `admin@veggie.com` / `admin123`.

## APIs Overview

### Common
- `GET /api/health` - Health check
- `POST /api/auth/login` - Login (Admin & Customer)
- `GET /api/auth/me` - Current user (JWT)
- `GET /api/products` - List all veggies
- `GET /api/orders/:id` - Get order details (Admin or owner)

### Customer
- `POST /api/auth/register` - Register customer
- `POST /api/orders` - Place order (Customer JWT)
- `GET /api/orders/my` - View own orders (Customer JWT)

### Admin
- `POST /api/products` - Add veggie (Admin JWT)
- `GET /api/orders` - View all orders (Admin JWT)

See [../API_DOCS.md](../API_DOCS.md) for full request/response details.
