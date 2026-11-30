// Каркас: шапка сайту. Навігація вставляється через `children`.
function SiteHeader({ title, children = null }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <p className="site-header__brand">{title}</p>
        {children}
      </div>
    </header>
  );
}

export default SiteHeader;
