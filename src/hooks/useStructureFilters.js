import { useSearchParams } from 'react-router';

const AVAILABILITY_VALUES = ['ready', 'pending'];

// Власний хук фільтрації каталогу. Єдине джерело істини для фільтрів — URL
// (?category=...&availability=...), тому окремих useState немає: значення
// читаються з useSearchParams під час рендеру, а зміни записуються назад в URL.
// Некоректні або невідомі значення в адресі трактуються як «усі».
// `categories` і `filteredStructures` — похідні дані (без useEffect).
function useStructureFilters(structures) {
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = [...new Set(structures.map((structure) => structure.category))];

  const categoryParam = searchParams.get('category');
  const availabilityParam = searchParams.get('availability');
  const category = categories.includes(categoryParam) ? categoryParam : 'all';
  const availability = AVAILABILITY_VALUES.includes(availabilityParam)
    ? availabilityParam
    : 'all';

  const filteredStructures = structures.filter((structure) => {
    const matchesCategory = category === 'all' || structure.category === category;
    const matchesAvailability =
      availability === 'all' ||
      (availability === 'ready' ? structure.available : !structure.available);
    return matchesCategory && matchesAvailability;
  });

  // Зміна одного параметра зберігає решту параметрів адреси.
  // replace: зміна фільтра не додає запис в історію браузера.
  const updateParam = (name, value) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value === 'all') {
          next.delete(name);
        } else {
          next.set(name, value);
        }
        return next;
      },
      { replace: true },
    );
  };

  const setCategory = (value) => updateParam('category', value);
  const setAvailability = (value) => updateParam('availability', value);

  const resetFilters = () => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        next.delete('category');
        next.delete('availability');
        return next;
      },
      { replace: true },
    );
  };

  return {
    category,
    availability,
    categories,
    filteredStructures,
    setCategory,
    setAvailability,
    resetFilters,
  };
}

export default useStructureFilters;
