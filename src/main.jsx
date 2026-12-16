
import NotFound from "./routes/not-found/NotFound";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/index.css";
import "./styles/utilities.css";

import { BrowserRouter, Route, Routes } from "react-router";
import About from "./routes/about/About";
import Cart from "./routes/cart/Cart";
import Home from "./routes/home/Home";
import Login from "./routes/login/Login";
import MyPage from "./routes/my-page/MyPage";
import Product from "./routes/product/Product";
import Products from "./routes/products/Products";
import ThankYou from "./routes/thank-you/ThankYou";
import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import AuthProvider from "./components/login/AuthProvider";
import Register from "./routes/register/Register";
import CartProvider from "./components/cart/CartProvider";
import Terms from "./routes/terms/Terms";

// FAVORITES: Provides shared favorites state throughout the application.
// Must be inside AuthProvider because it uses useAuth().
// It makes favorites available to product cards, product pages and My Page.
import { FavoritesProvider } from "./context/FavoritesContext.jsx";

// ORDER HISTORY: Provides shared, user-specific order history throughout the app.
// Must be inside AuthProvider because it reads the authenticated user.
import { OrderHistoryProvider } from "./context/OrderHistoryProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AuthProvider>
        {/* CART: Provides shared cart state throughout the application. */}
        <CartProvider>
          {/* FAVORITES: Must be inside AuthProvider because it uses useAuth().
              It makes the shared favorites state available to product cards,
              product pages and My Page. */}
          <FavoritesProvider>
            <OrderHistoryProvider>
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<Product />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/thank-you/:orderNumber" element={<ThankYou />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/my-page/*" element={<MyPage />} />
                <Route path="/about" element={<About />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              <Footer />
            </OrderHistoryProvider>
          </FavoritesProvider>
          {/* FAVORITES: end of the FavoritesProvider wrapper. */}
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
