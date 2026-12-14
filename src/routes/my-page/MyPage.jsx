import { startTransition } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../components/login/useAuth";
import ProtectedRoute from "../../components/login/ProtectedRoute";
import Favorites from "../../components/favorites/Favorites";
import OrderHistory from "../../components/order-history/OrderHistory";

const mockInfo = {
  fullName: "Alex Andersson",
  email: "alex.andersson@example.com",
  phone: "070-123 45 67",
  address: "Storgatan 12, 123 45 Stockholm",
  memberSince: "2026",
};

function MyPageContent() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    startTransition(() => {
      navigate("/");
      logout();
    });
  }

  return (
    <section className="my-page">
      <h1>My Page</h1>
      <p className="my-page__welcome">
        Welcome, <strong>{user.userName}</strong>!
      </p>

      <section className="my-page__section" aria-labelledby="my-info-title">
        <h2 id="my-info-title">My details</h2>
        <dl className="my-page__info">
          <div className="my-page__info-row">
            <dt>Username</dt>
            <dd>{user.userName}</dd>
          </div>
          <div className="my-page__info-row">
            <dt>Name</dt>
            <dd>{mockInfo.fullName}</dd>
          </div>
          <div className="my-page__info-row">
            <dt>Email</dt>
            <dd>{mockInfo.email}</dd>
          </div>
          <div className="my-page__info-row">
            <dt>Phone</dt>
            <dd>{mockInfo.phone}</dd>
          </div>
          <div className="my-page__info-row">
            <dt>Address</dt>
            <dd>{mockInfo.address}</dd>
          </div>
          <div className="my-page__info-row">
            <dt>Member since</dt>
            <dd>{mockInfo.memberSince}</dd>
          </div>
        </dl>

        <p className="my-page__note">
          The details above are made up, except for your username.
        </p>

        <button type="button" className="my-page__logout" onClick={handleLogout}>
          Sign out
        </button>
      </section>

      <Favorites />

      <OrderHistory />
    </section>
  );
}

export default function MyPage() {
  return (
    <ProtectedRoute>
      <MyPageContent />
    </ProtectedRoute>
  );
}
