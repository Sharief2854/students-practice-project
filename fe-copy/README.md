# Veggie Mart - Frontend

Simple React + Axios + `.env` frontend for student practice.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` (already set up):
   - `VITE_API_URL=http://localhost:5000/api`
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Components
- `App.jsx` - Auth state, header navigation, and view switching
- `Landing.jsx` - Landing page showing available veggies and Login/Register buttons
- `Auth.jsx` - Login (Admin & Customer) and Customer Register
- `AdminDashboard.jsx` - Add veggies, view inventory, and view all customer orders
- `CustomerDashboard.jsx` - Browse veggies, place orders, and view own orders

## APIs Used
- **Common:** `POST /auth/login`, `GET /auth/me`, `GET /products`
- **Customer:** `POST /auth/register`, `POST /orders`, `GET /orders/my`
- **Admin:** `POST /products`, `GET /orders`

See [../API_DOCS.md](../API_DOCS.md) for full API documentation.
