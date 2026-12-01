# TESOR WORLD Product Detail Page

### Files
- `src/pages/ProductDetails/ProductDetails.jsx`
- `src/pages/ProductDetails/ProductDetails.css`
- `src/pages/ProductDetails/productData.js`

### Install
```bash
npm install react-icons react-router-dom
```
(If already installed, no need to reinstall.)

### Route in `src/App.jsx`
```jsx
import ProductDetails from "./pages/ProductDetails/ProductDetails";

// Inside <Routes>
<Route path="/product/:slug" element={<ProductDetails />} />
```

### Product card link
In every listing page, import `Link`:
```jsx
import { Link } from "react-router-dom";
```
Use:
```jsx
<Link to={`/product/${product.slug}`} className="view-details-btn">View Details</Link>
```
Each card object must have a unique `slug` matching a record in `productData.js`.

### Catalogue and images
The included catalogue has one starter product per category. It is not the full live inventory. Replace sample product details with confirmed business data. Add images under `public/images/products/...` matching the paths in `productData.js`, or update those paths. Add multiple image paths to `images` for a gallery.

### Cart and wishlist
LocalStorage keys: `tesorCart`, `tesorWishlist`. Events: `tesorCartUpdated`, `tesorWishlistUpdated`. Your cart page, wishlist page and header counters must read the same keys to stay in sync. Add to Cart stores data locally; it does not process payment or create a server order.

### WhatsApp
Configured to `+91 98860 48525` from the supplied project brief. Confirm the number before launch.

### Before production
Verify actual product names, SKU, images, prices, availability, materials, dimensions, variants, warranty (where applicable), care instructions and delivery information. Do not publish placeholder values as confirmed specifications.
