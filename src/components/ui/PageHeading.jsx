// Спільний UI-компонент: заголовок сторінки з необов’язковим вступом.
function PageHeading({ title, lead = '' }) {
  return (
    <header className="page__header">
      <h1>{title}</h1>
      {lead ? <p className="page__lead">{lead}</p> : null}
    </header>
  );
}

export default PageHeading;
