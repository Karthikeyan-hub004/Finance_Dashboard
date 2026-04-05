import { useContext, useState } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { categories } from '../data/mockData';

export const RoleSwitcher = () => {
  const { role, setRole } = useContext(FinanceContext);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    amount: '',
    category: 'Food',
    type: 'expense'
  });

  const { addTransaction } = useContext(FinanceContext);

  const handleAddTransaction = () => {
    if (formData.amount) {
      addTransaction({
        date: formData.date,
        amount: Number(formData.amount),
        category: formData.category,
        type: formData.type
      });
      setFormData({
        date: new Date().toISOString().split('T')[0],
        amount: '',
        category: 'Food',
        type: 'expense'
      });
      setShowAddModal(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
        <div className="flex flex-col gap-3">
          <span className="text-gray-700 font-medium">Current Role:</span>
          <div className="inline-flex w-full sm:w-auto rounded-lg bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => setRole('viewer')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-md text-sm font-medium transition ${
                role === 'viewer'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Viewer
            </button>
            <button
              type="button"
              onClick={() => setRole('admin')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-md text-sm font-medium transition ${
                role === 'admin'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Admin
            </button>
          </div>
          <p className="text-sm text-gray-600">
            {role === 'admin' 
              ? '✓ You can add/edit/delete transactions' 
              : '✓ You can only view transactions'}
          </p>
        </div>
        {role === 'admin' && (
          <button
            onClick={() => setShowAddModal(true)}
            className="w-full md:w-auto bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
          >
            + Add Transaction
          </button>
        )}
      </div>

      {showAddModal && role === 'admin' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-5 sm:p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">Add New Transaction</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="Enter amount"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.filter(c => c !== 'All').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTransaction}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
              >
                Add Transaction
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
