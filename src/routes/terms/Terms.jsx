import { useEffect } from "react";
import { Link } from "react-router";
import "./Terms.css";

const SHIPPING_COST = 49;
const FREE_SHIPPING_FROM = 500;
const RETURN_DAYS = 14;
const LAST_UPDATED = "14 December 2026";

const sections = [
  { id: "general", title: "1. General" },
  { id: "orders", title: "2. Orders and prices" },
  { id: "payment", title: "3. Payment" },
  { id: "shipping", title: "4. Shipping and delivery" },
  { id: "returns", title: "5. Right of withdrawal and returns" },
  { id: "complaints", title: "6. Complaints and faulty items" },
  { id: "personal-data", title: "7. Personal data" },
  { id: "disputes", title: "8. Disputes" },
  { id: "changes", title: "9. Changes to these terms" },
];

export default function Terms() {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="terms-page">
      <header className="terms-page__header">
        <h1 className="terms-page__title">Terms of purchase &amp; shipping</h1>
        <p className="terms-page__updated">Last updated: {LAST_UPDATED}</p>
        <p className="terms-page__intro">
          These terms apply to all purchases made at Vintmarie. Please read
          them carefully before placing your order. By completing a purchase
          you confirm that you have read and accept these terms.
        </p>
      </header>

      <aside className="terms-page__notice" aria-label="School project notice">
        <p className="terms-page__notice-title">This is a school project</p>
        <p className="terms-page__notice-text">
          Vintmarie is a student project built in a frontend development
          course. All purchases are virtual: no payments are charged, no
          orders are processed and no items are shipped. The terms below show
          how a real online clothing store could present its conditions.
        </p>
      </aside>

      <dl className="terms-page__summary">
        <div className="terms-page__summary-item">
          <dt>Shipping</dt>
          <dd>{SHIPPING_COST} kr</dd>
        </div>
        <div className="terms-page__summary-item">
          <dt>Free shipping</dt>
          <dd>From {FREE_SHIPPING_FROM} kr</dd>
        </div>
        <div className="terms-page__summary-item">
          <dt>Delivery</dt>
          <dd>2–5 business days</dd>
        </div>
        <div className="terms-page__summary-item">
          <dt>Returns</dt>
          <dd>{RETURN_DAYS} days</dd>
        </div>
      </dl>

      <nav className="terms-page__toc" aria-labelledby="terms-toc-title">
        <h2 id="terms-toc-title" className="terms-page__toc-title">
          Contents
        </h2>
        <ol className="terms-page__toc-list">
          {sections.map((section) => (
            <li key={section.id}>
              <a className="terms-page__toc-link" href={`#${section.id}`}>
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="terms-page__content">
        <section id="general" className="terms-page__section">
          <h2 className="terms-page__heading">1. General</h2>
          <p>
            Vintmarie sells second-hand and vintage clothing online to
            consumers in Sweden. These terms, together with the information
            given at checkout, form the agreement between you and Vintmarie.
          </p>
          <p>
            To shop with us you must be at least 18 years old, or have the
            consent of a parent or legal guardian. Questions about your order
            are always welcome through the{" "}
            <Link className="terms-page__link" to="/about#contact">
              contact form
            </Link>
            .
          </p>
        </section>

        <section id="orders" className="terms-page__section">
          <h2 className="terms-page__heading">2. Orders and prices</h2>
          <p>
            All prices are in Swedish kronor (SEK) and include 25% VAT. The
            shipping cost is added at checkout and is always shown before you
            confirm your order.
          </p>
          <p>
            When you place an order you will receive an order confirmation by
            email. The agreement becomes binding when the order confirmation
            has been sent. Please check that the confirmation is correct and
            contact us as soon as possible if something is wrong.
          </p>
          <p>
            Many of our garments are one-of-a-kind. If an item is sold out
            before your order is processed, we will contact you and refund
            the amount for that item in full. We reserve the right to cancel
            orders that contain obvious pricing errors.
          </p>
        </section>

        <section id="payment" className="terms-page__section">
          <h2 className="terms-page__heading">3. Payment</h2>
          <p>
            You pay by card (Visa or Mastercard) or with the other payment
            methods shown at checkout. The amount is reserved when you place
            your order and is charged when the order is dispatched. All card
            payments are handled through encrypted connections by our
            payment provider. Vintmarie never stores your card details.
          </p>
        </section>

        <section id="shipping" className="terms-page__section">
          <h2 className="terms-page__heading">4. Shipping and delivery</h2>
          <p>We currently deliver to addresses in Sweden only.</p>
          <ul className="terms-page__list">
            <li>
              Standard shipping costs <strong>{SHIPPING_COST} kr</strong> per
              order.
            </li>
            <li>
              Shipping is <strong>free on orders of {FREE_SHIPPING_FROM} kr
              or more</strong>. The order value is calculated after any
              discounts, excluding the shipping cost.
            </li>
            <li>
              Orders are dispatched within 1–2 business days. Delivery
              normally takes 2–5 business days from dispatch.
            </li>
            <li>
              Parcels are delivered to your nearest service point. You will
              receive a tracking number by email when your order has been
              dispatched.
            </li>
          </ul>
          <p>
            During campaigns and holidays, delivery times may be longer. If
            your order is delayed by more than 30 days, you have the right to
            cancel it and receive a full refund.
          </p>
          <p>
            Parcels that are not collected within the pickup period are
            returned to us. For uncollected parcels we may charge a fee of{" "}
            {SHIPPING_COST} kr to cover the return shipping.
          </p>
        </section>

        <section id="returns" className="terms-page__section">
          <h2 className="terms-page__heading">
            5. Right of withdrawal and returns
          </h2>
          <p>
            Under the Swedish Distance Contracts Act (Distansavtalslagen) you
            have the right to withdraw from your purchase within{" "}
            <strong>{RETURN_DAYS} days</strong> from the day you received
            your order. You do not need to give a reason.
          </p>
          <p>To make a return:</p>
          <ol className="terms-page__list">
            <li>
              Notify us through the{" "}
              <Link className="terms-page__link" to="/about#contact">
                contact form
              </Link>{" "}
              within {RETURN_DAYS} days. Include your order number and which
              items you want to return.
            </li>
            <li>
              Pack the items securely, with tags still attached, and send
              them back to us no later than {RETURN_DAYS} days after your
              notice.
            </li>
            <li>
              We refund the purchase price, including the original standard
              shipping cost, within {RETURN_DAYS} days of receiving your
              notice. We may wait with the refund until we have received the
              items.
            </li>
          </ol>
          <p>
            You pay the cost of sending the items back. Returned items must
            be unworn, unwashed and in the same condition as when you
            received them. You may examine an item as you would in a shop,
            but if it has been handled more than necessary we may reduce the
            refund to cover its loss of value.
          </p>
          <p>
            Since most of our garments are unique, we cannot offer direct
            exchanges. Return the item and place a new order instead.
          </p>
        </section>

        <section id="complaints" className="terms-page__section">
          <h2 className="terms-page__heading">
            6. Complaints and faulty items
          </h2>
          <p>
            Under the Swedish Consumer Sales Act (Konsumentköplagen) you have
            the right to complain about faults that existed when you received
            the item, for up to three years after delivery. Report a fault
            within a reasonable time after you discovered it. A complaint
            made within two months is always considered to be made in time.
          </p>
          <p>
            Our garments are vintage and second-hand. Signs of wear that are
            normal for the age of the item, and that are described in the
            product listing, are not considered faults.
          </p>
          <p>
            If you have received a faulty or incorrect item, contact us and
            include your order number and a photo of the fault. We pay the
            return shipping for approved complaints and will offer a repair,
            a price reduction or a full refund.
          </p>
        </section>

        <section id="personal-data" className="terms-page__section">
          <h2 className="terms-page__heading">7. Personal data</h2>
          <p>
            We process your personal data in accordance with the General Data
            Protection Regulation (GDPR). We only use your details to handle
            your orders, deliveries, returns and customer service, and we
            never sell your data to third parties.
          </p>
          <p>
            In this school project, your account and favourites are only
            stored in your own web browser (localStorage) and are never sent
            to a server.
          </p>
        </section>

        <section id="disputes" className="terms-page__section">
          <h2 className="terms-page__heading">8. Disputes</h2>
          <p>
            If you are not satisfied with how we have handled your matter,
            please contact us first so that we can try to find a solution
            together. If we cannot agree, you can turn to the National Board
            for Consumer Disputes (Allmänna reklamationsnämnden, ARN). We
            follow ARN&apos;s recommendations. Disputes are otherwise settled
            by a Swedish court under Swedish law.
          </p>
        </section>

        <section id="changes" className="terms-page__section">
          <h2 className="terms-page__heading">9. Changes to these terms</h2>
          <p>
            We may update these terms from time to time. The terms that apply
            to your purchase are the ones published on this page when you
            placed your order.
          </p>
        </section>
      </div>
    </main>
  );
}
