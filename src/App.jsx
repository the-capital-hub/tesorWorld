
import React from "react";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Global Components
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import AIAssistant from "./components/AIAssistant/AIAssistant";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";

// Main Pages
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Shop from "./Pages/Shop/Shop";

// Category Pages
import Mandir from "./Pages/Mandir/Mandir";
import Brass from "./Pages/Brass/Brass";
import Sofa from "./Pages/Sofa/Sofa";
import Garden from "./Pages/Garden/Garden";
import WallDecor from "./Pages/WallDecor/WallDecor";
import HomeFragrances from "./Pages/HomeFragrances/HomeFragrances";
import CurtainsBlinds from "./Pages/CurtainsBlinds/CurtainsBlinds";
import Furniture from "./Pages/Furniture/Furniture";
import Tableware from "./Pages/Tableware/Tableware";
import Wallpaper from "./Pages/Wallpaper/Wallpaper";
import Paintings from "./Pages/Paintings/Paintings";
import WoodenFlooring from "./Pages/WoodenFlooring/WoodenFlooring";
import Mattress from "./Pages/Mattress/Mattress";

// Product & Wishlist Pages
import ProductDetails from "./Pages/ProductDetails/ProductDetails";
import Wishlist from "./Pages/Wishlist/Wishlist";
import Cart from "./Pages/Cart/Cart";
import Contact from "./Pages/Contact/Contact";

const App = () => {
  return (
    <>
      {/* Global Navbar */}
      <Navbar />

      {/* Main Website Content */}
      <main>
        <Routes>
          {/* Main Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/shop" element={<Shop />} />

          {/* Category Routes */}
          <Route path="/shop/mandir" element={<Mandir />} />
          <Route path="/shop/brass" element={<Brass />} />
          <Route path="/shop/sofa" element={<Sofa />} />
          <Route path="/shop/garden" element={<Garden />} />
          <Route path="/shop/wall-decor" element={<WallDecor />} />

          <Route
            path="/shop/home-fragrances"
            element={<HomeFragrances />}
          />

          <Route
            path="/shop/curtains-blinds"
            element={<CurtainsBlinds />}
          />

          <Route path="/shop/furniture" element={<Furniture />} />
          <Route path="/shop/tableware" element={<Tableware />} />
          <Route path="/shop/wallpaper" element={<Wallpaper />} />
          <Route path="/shop/paintings" element={<Paintings />} />

          <Route
            path="/shop/wooden-flooring"
            element={<WoodenFlooring />}
          />

          <Route path="/shop/mattress" element={<Mattress />} />
          <Route path="/contact" element={<Contact />} />

          {/* Dynamic Product Details Route */}
          <Route
            path="/product/:slug"
            element={<ProductDetails />}
          />

          {/* Wishlist Route */}
          <Route
            path="/wishlist"
            element={<Wishlist />}
          />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating Components */}
      <AIAssistant />
      <WhatsAppButton />

      {/* Global Toast Notifications */}
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={10}
        toastOptions={{
          duration: 2500,
          style: {
            background: "#211A16",
            color: "#F5EFE4",
            border: "1px solid #A87929",
            borderRadius: "8px",
            padding: "13px 18px",
            fontFamily: "DM Sans, sans-serif",
            fontSize: "13px",
            boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
          },
          success: {
            iconTheme: {
              primary: "#D4A353",
              secondary: "#211A16",
            },
          },
          error: {
            iconTheme: {
              primary: "#E57373",
              secondary: "#211A16",
            },
          },
        }}
      />
    </>
  );
};

export default App;
