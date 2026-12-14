import { useId, useState } from "react";
import "./FaqCard.css";

export default function FaqCard({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = useId();

  return (
    <section className="faq__card">
      <p className="faq__heading">
        <button
          type="button"
          className="faq__question"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span>{question}</span>
          <span
            className={`faq__icon ${isOpen ? "faq__icon--open" : ""}`}
            aria-hidden="true"
          >
            +
          </span>
        </button>
      </p>

      <div
        id={contentId}
        className={`faq__collapse ${isOpen ? "faq__collapse--open" : ""}`}
        aria-hidden={!isOpen}
      >
        <div className="faq__collapse-inner">
          <div className="faq__info">
            <p>{answer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
