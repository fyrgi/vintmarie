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

// FAVORITES: Provides shared, user-specific favorites state throughout the app.
// Must be inside AuthProvider because it reads the authenticated user.
import { FavoritesProvider } from "./context/FavoritesContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        {/* FAVORITES: Must be inside AuthProvider because it uses useAuth().
            It makes the shared favorites state available to product cards,
            product pages and My Page. */}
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
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </FavoritesProvider>
        {/* FAVORITES: end of the FavoritesProvider wrapper. */}
      </AuthProvider>
      {/* LOGIN: end of the AuthProvider wrapper. */}
    </BrowserRouter>
  </StrictMode>,
);
