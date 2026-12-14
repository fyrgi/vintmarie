
import "./AccountDetails.css";

export default function AccountDetails({ user, accountInfo }) {
  const details = [
    {
      label: "Username",
      value: user?.userName,
    },
    {
      label: "Full name",
      value: accountInfo?.fullName,
    },
    {
      label: "Email",
      value: accountInfo?.email,
    },
    {
      label: "Phone",
      value: accountInfo?.phone,
    },
    {
      label: "Address",
      value: accountInfo?.address,
    },
    {
      label: "Member since",
      value: accountInfo?.memberSince,
    },
  ];

  return (
    <section className="account-details" aria-labelledby="account-details-title">
      <div className="account-details__header">
        <h2 id="account-details-title">Account details</h2>
        <p>Your personal account information.</p>
      </div>

      <dl className="account-details__list">
        {details.map(({ label, value }) => (
          <div className="account-details__item" key={label}>
            <dt>{label}</dt>
            <dd>{value ?? "Not provided"}</dd>
          </div>
        ))}
      </dl>

      <p className="account-details__notice">
        Account information is currently displayed using mock data, except
        for your username.
      </p>
    </section>
  );
}
