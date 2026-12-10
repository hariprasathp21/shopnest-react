# ShopNest React Frontend

The React frontend for the ShopNest e-commerce platform (React Module End Assignment 3).

## Features
- React Router pages: Home, Products, Product Detail (`/products/:id`), Cart, Contact (and a 404 page)
- Navbar with active link highlighting and a live cart count
- Reusable components: Navbar, ProductCard, ProductGrid, CategoryFilter, CartItem
- Global cart using the Context API and `useContext` (no prop drilling), saved in localStorage
- Products fetched with `useEffect` + Axios inside a custom hook (`useProducts`), with a loading spinner and an error message
- Product Detail page using `useParams` with an Add to Cart button
- Cart page with quantity +/-, remove button, subtotal, 18% tax estimate and total
- Responsive layout for desktop, tablet and mobile

## How to run
```
npm install
npm run dev
```
Open the link shown in the terminal (usually http://localhost:5173).

## Connecting to the backend later
Products are loaded from `public/products.json` for now. Once the Phase 4 backend is ready,
change the single line in `src/api/config.js` to the backend products URL.

## Deploy to Netlify
1. Push this project to GitHub.
2. On netlify.com choose **Add new site -> Import an existing project -> GitHub** and pick this repo.
3. Build command: `npm run build`, Publish directory: `dist` (already set in `netlify.toml`).
4. Click **Deploy** and copy the live URL.

Live URL: _add your Netlify link here_
