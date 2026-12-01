import EmptyState from '../components/ui/EmptyState.jsx';
import LinkButton from '../components/ui/LinkButton.jsx';
import PageHeading from '../components/ui/PageHeading.jsx';
import { APP_TITLE } from '../data/appInfo.js';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

// Сторінка 404: відображається для маршруту `*`, коли жоден інший не збігся.
function NotFoundPage() {
  useDocumentTitle(`Сторінку не знайдено — ${APP_TITLE}`);

  return (
    <>
      <PageHeading title="404 — сторінку не знайдено" />
      <EmptyState title="Такої адреси в застосунку немає">
        <p className="page__lead">Перевірте посилання або поверніться на головну сторінку.</p>
        <LinkButton to="/">На головну</LinkButton>
      </EmptyState>
    </>
  );
}

export default NotFoundPage;
