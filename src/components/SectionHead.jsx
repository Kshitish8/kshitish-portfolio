export default function SectionHead({ label, children, id }) {
  return (
    <header className="shead">
      <p className="label">({label})</p>
      <h2 id={id} className="shead__title">
        {children}
      </h2>
    </header>
  );
}
