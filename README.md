# Marketly — Full-stack shopping cart

A responsive React + Express shopping cart demo. The React application communicates only with the Express API. Express fetches product catalogue/search/detail data from DummyJSON.

## Requirements
- Node.js 18 or newer (Node 18+ includes `fetch`)
- npm
- Internet access for DummyJSON product data and product thumbnail images

## 1. Start the Express backend
Open a terminal:

```bash
cd shopping-cart/server
npm install
npm run dev
```

Backend runs at `http://localhost:5000`.

## 2. Start the React frontend
Open a second terminal:

```bash
cd shopping-cart/client
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`). Keep both terminals running.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | All products |
| GET | `/products/:id` | One product |
| GET | `/products/search?q=phone` | Search products |
| POST | `/cart` | Add item; JSON `{ "productId": 1, "quantity": 1 }` |
| GET | `/cart` | Cart items and totals |
| GET | `/cart/summary` | Cart totals only |
| PUT | `/cart/:id` | Set quantity; JSON `{ "quantity": 2 }` |
| DELETE | `/cart/:id` | Remove one item |
| DELETE | `/cart` | Clear cart |

## Notes
- Product data is read from `https://dummyjson.com/products` by the Express backend.
- Cart data is held in a server-side in-memory `Map`. It is shared by clients while the server is running, but resets when the server restarts. For production, replace it with a database such as MongoDB or PostgreSQL.
- The checkout button is intentionally a demo notice; no payment is collected.
- CORS currently permits the Vite development origin `http://localhost:5173`. Update it when deploying the frontend elsewhere.
