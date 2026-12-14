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
          <input type="submit" value="Send" />
        </form>
        <div className="contact__info">
          <h3>Information</h3>
          <ul>
            <li>Address: Loremipsumstreet 4</li>
            <li>etc...</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
