import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact__content container">
      <h2>Contact us</h2>
        <form className="contact__form">
          <label className="contact__label">
            Email
            <input type="email" name="email" id="email" />
          </label>
          <label className="contact__label">
            Name
            <input type="text" name="name" id="name" />
          </label>
          <label className="contact__label">
            Message
            <textarea name="message" id="message"></textarea>
          </label>
          <input className="contact__submit" type="submit" value="Send" />
        </form>
        <div className="contact__info">
          <h3>Information</h3>
          <ul>
            <li>Address: Sömmerskegatan 12, 413 05 Göteborg</li>
            <li>Email: hello@vintmarie.se</li>
            <li>Opening hours: Tue–Fri 11–18, Sat 11–16</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
