import "./ProductAccordion.css";

export default function ProductAccordion({
  title,
  id,
  defaultOpen = false,
  children,
}) {
  return (
    <details
      className="product-accordion"
      id={id}
      open={defaultOpen}
    >
      <summary>
        <span>{title}</span>
        <span className="product-accordion__indicator" aria-hidden="true" />
      </summary>
      <div className="product-accordion__content">{children}</div>
    </details>
  );
}
