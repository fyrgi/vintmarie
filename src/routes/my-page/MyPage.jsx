import { startTransition } from "react";
import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useNavigate,
} from "react-router";
import { useAuth } from "../../components/login/useAuth";
import ProtectedRoute from "../../components/login/ProtectedRoute";
import AccountDetails from "../../components/account-details/AccountDetails";
import Favorites from "../../components/favorites/Favorites";
import OrderHistory from "../../components/order-history/OrderHistory";
import "./MyPage.css";

const mockInfo = {
  fullName: "Alex Andersson",
  email: "alex.andersson@example.com",
  phone: "070-123 45 67",
  address: "Storgatan 12, 123 45 Stockholm",
  memberSince: "2026",
};


function MyPageLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    startTransition(() => {
      navigate("/");
      logout();
    });
  }

  return (
    <main className="my-page">
      <header className="my-page__header">
        <h1>My Page</h1>
        <p className="my-page__welcome">
          Welcome, <strong>{user.userName}</strong>!
        </p>
      </header>

      <div className="my-page__layout">
        <nav className="my-page__nav" aria-label="My page sections">
          <NavLink to="/my-page/details" className="my-page__nav-link">
            My details
          </NavLink>
          <NavLink to="/my-page/favorites" className="my-page__nav-link">
            Favorites
          </NavLink>
          <NavLink to="/my-page/orders" className="my-page__nav-link">
            Order history
          </NavLink>

          <button
            type="button"
            className="my-page__signout"
            onClick={handleLogout}
          >
            Sign out
          </button>
        </nav>

        <div className="my-page__content">
          <Routes>
            <Route index element={<Navigate to="/my-page/details" replace />} />
            <Route path="details" element={<AccountDetails user={user} accountInfo={mockInfo} />} />
            <Route path="favorites" element={<Favorites />} />
            <Route path="orders" element={<OrderHistory />} />
          </Routes>
        </div>
      </div>
    </main>
  );
}

export default function MyPage() {
  return (
    <ProtectedRoute>
      <MyPageLayout />
    </ProtectedRoute>
  );
}
