# Veggie Mart API Documentation

Base URL: `http://localhost:5000/api`

All protected endpoints require the JWT access token in the `Authorization` header:
`Authorization: Bearer <token>`

---

## 1. Common APIs (Admin & Customer / Public)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Public | Health check |
| `POST` | `/auth/login` | Public | Login for both Admin and Customer |
| `GET` | `/auth/me` | JWT Required | Get current logged-in user details |
| `GET` | `/auth/profile` | JWT Required | Get full user profile (Admin & Customer) |
| `GET` | `/products` | Public | List all available vegetables |
| `GET` | `/orders/:id` | JWT Required | Get single order details (Admin or order owner) |

### `POST /auth/login`
- **Body:** `{ "email": "admin@veggie.com", "password": "admin123" }`
- **Response:** `{ "token": "<jwt>", "user": { "id", "name", "email", "role" } }`

---

## 2. Customer APIs

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Register a new customer account |
| `POST` | `/orders` | Customer JWT | Place a new vegetable order |
| `GET` | `/orders/my` | Customer JWT | Get all orders placed by the logged-in customer |

### `POST /auth/register`
- **Body:** `{ "name": "Ravi", "email": "ravi@example.com", "password": "secret" }`
- **Response:** `{ "token": "<jwt>", "user": { "id", "name", "email", "role": "customer" } }`

### `POST /orders`
- **Body:** `{ "items": [{ "productId": "<id>", "quantity": 2 }] }`
- **Response:** Created order object with `items`, `totalAmount`, and `status`.

---

## 3. Admin APIs

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/products` | Admin JWT | Add a new vegetable product |
| `GET` | `/orders` | Admin JWT | Get all customer orders with customer details |

### `POST /products`
- **Body:** `{ "name": "Tomato", "price": 40, "unit": "kg", "stock": 50, "description": "Fresh farm tomatoes" }`
- **Response:** Created product object.
