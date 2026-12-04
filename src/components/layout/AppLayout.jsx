import MainNav from './MainNav.jsx';
import SiteHeader from './SiteHeader.jsx';

// Каркас застосунку: шапка + основна зона. Вміст сторінки приходить через `children`.
function AppLayout({ title = 'Minecraft Guidance', children }) {
  return (
    <div className="app-layout">
      <SiteHeader title={title}>
        <MainNav />
      </SiteHeader>
      <main className="page">{children}</main>
    </div>
  );
}

export default AppLayout;
