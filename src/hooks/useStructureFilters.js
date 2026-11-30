import { useState } from 'react';

// Власний хук фільтрації каталогу.
// У state зберігаються лише значення фільтрів; список `filteredStructures`
// та `categories` — похідні дані, їх обчислено під час рендеру
// (без useEffect і без дублювання в окремому useState).
function useStructureFilters(structures) {
  const [category, setCategory] = useState('all');
  const [availability, setAvailability] = useState('all'); // 'all' | 'ready' | 'pending'

  const categories = [...new Set(structures.map((structure) => structure.category))];

  const filteredStructures = structures.filter((structure) => {
    const matchesCategory = category === 'all' || structure.category === category;
    const matchesAvailability =
      availability === 'all' ||
      (availability === 'ready' ? structure.available : !structure.available);
    return matchesCategory && matchesAvailability;
  });

  const resetFilters = () => {
    setCategory('all');
    setAvailability('all');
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
