import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { categories } from '../data/mockData';

export const Filters = () => {
  const { filters, setFilters } = useContext(FinanceContext);

  const handleCategoryChange = (category) => {
    setFilters({ ...filters, category });
  };

  const handleSearchChange = (search) => {
    setFilters({ ...filters, search });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-6">
      <h2 className="text-lg font-bold mb-4 text-gray-800">Filters</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            value={filters.category}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
          <input
            type="text"
            placeholder="Search by category or type..."
            value={filters.search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <button
        onClick={() => setFilters({ category: 'All', search: '' })}
        className="mt-4 w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
      >
        Clear Filters
      </button>
    </div>
  );
};
