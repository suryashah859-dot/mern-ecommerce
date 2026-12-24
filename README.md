# MERN Commerce — E-commerce Starter

A beginner-friendly full-stack e-commerce learning project using MongoDB, Express, React, and Node.js. It is independently written and inspired by the general buyer/admin workflows and MERN architecture in [Mohamed Samara's MERN Ecommerce repository](https://github.com/mohamedSamara/mern-ecommerce); it does not copy that repository's source files.

## Features
- Product catalogue, search, product details
- Shopping cart with quantity controls
- User registration and login (JWT + bcrypt)
- Demo checkout and order history (no real payment)
- Admin product creation/deletion and order-status management
- Responsive React interface

## Stack
React + Vite + React Router + Axios; Node.js + Express; MongoDB + Mongoose; JWT authentication.

## Requirements
Node.js 18+, npm, and MongoDB local or Atlas.

## Setup
1. Extract the ZIP and open this folder in VS Code.
2. Install dependencies:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

3. Copy `server/.env.example` to `server/.env` and configure `MONGO_URI` and a long random `JWT_SECRET`.
4. Start MongoDB.
5. Add sample products and a demo admin:

```bash
npm run seed
```

6. Start frontend and backend:

```bash
npm run dev
```

Frontend: http://localhost:5173  
API health: http://localhost:5000/api/health

 ## Live Demo
- Website: https://mern-ecommerce-client-beta.vercel.app
- API: https://mern-ecommerce-server-seven.vercel.app/api/products

## Deployment
- Frontend: Vercel (React + Vite)
- Backend: Vercel (Node.js + Express)
- Database: MongoDB Atlas

## API
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/products` | Public | List/search products |
| GET | `/api/products/:id` | Public | Product details |
| POST | `/api/products` | Admin | Create product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/auth/register` | Public | Register |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | User | Current user |
| POST | `/api/orders` | User | Place demo order |
| GET | `/api/orders/my` | User | My orders |
| GET | `/api/orders` | Admin | All orders |
| PATCH | `/api/orders/:id/status` | Admin | Update order status |

## Important
Checkout creates an order record but does not process payments. Before production, add a real payment provider, stronger validation, rate limiting, tests, secure cookie-based sessions, inventory transaction handling, shipping/tax rules, monitoring, and deployment secrets management. Never commit `.env` files. Product photos are remote sample image URLs; replace them with properly licensed images.

## Portfolio guidance
Customize the UI, add categories/filters, wishlist, reviews, image uploads, payment integration in test mode, tests, and deployment. Document which features you personally implemented and be ready to explain the code. If you reuse code/assets from the reference repository, review its MIT license and retain required notices.
