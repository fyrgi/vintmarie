import NotFound from "./routes/not-found/NotFound";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/index.css";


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
import { FavoritesProvider } from "./context/FavoritesContext.jsx";
import Terms from "./routes/terms/Terms";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <FavoritesProvider>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<Product />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/thank-you" element={<ThankYou />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/my-page" element={<MyPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
          </FavoritesProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
