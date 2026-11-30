// Спільний UI-компонент: смислова секція із заголовком.
// Вміст передається через `children` (композиція).
function Section({ id, title, count, children }) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <h2 id={headingId}>
        {title}
        {count !== undefined ? (
          <span className="page__count"> ({count})</span>
        ) : null}
      </h2>
      {children}
    </section>
  );
}

export default Section;
