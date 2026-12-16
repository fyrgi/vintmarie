import "./Faq.css";
import FaqCard from "./FaqCard.jsx";

const faqData = [
  {
    question: "How does sizing work?",
    answer:
      "Vintage sizes vary by era, so each listing includes flat-lay measurements in centimeters alongside a modern size estimate.",
  },
  {
    question: "What condition are items in?",
    answer:
      "Every piece is inspected, cleaned, and graded. Any minor wear or patina consistent with age is noted in the description.",
  },
  {
    question: "How fast is shipping?",
    answer:
      "Orders ship within 1–2 business days and typically arrive in 3–5 business days with full tracking.",
  },
  {
    question: "Can I return an item?",
    answer:
      "Yes, we accept returns within 14 days of delivery as long as the garment is unworn and in its original condition.",
  },
  {
    question: "Are pieces one-of-a-kind?",
    answer:
      "Most of our garments are single vintage finds—once a piece sells out, we cannot restock the exact same item.",
  },
  {
    question: "How should I wash them?",
    answer:
      "We recommend gentle cold hand-washing or air-drying to preserve vintage fabrics, dyes, and stitching.",
  },
];

const COLUMN_COUNT = 3;

function groupIntoColumns(items, columnCount) {
  const columns = [[], [], []];

  for (let i = 0; i < items.length; i++) {
    const columnIndex = i % columnCount;
    columns[columnIndex].push(items[i]);
  }

  return columns;
}

function createFaqCard(item) {
  return (
    <FaqCard
      key={item.question}
      question={item.question}
      answer={item.answer}
    />
  );
}

function createColumn(items, index) {
  const cards = items.map(createFaqCard);

  return (
    <div key={index} className="faq__col">
      {cards}
    </div>
  );
}

export default function Faq() {
  const groupedItems = groupIntoColumns(faqData, COLUMN_COUNT);
  const columns = groupedItems.map(createColumn);

  return (
    <section className="faq">
      <div className="faq__content container">
        <h2>FAQ</h2>
        <div className="faq__columns">{columns}</div>
      </div>
    </section>
  );
}
