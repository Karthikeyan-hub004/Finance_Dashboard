import { useContext, useState } from 'react';
import { FinanceContext } from '../context/FinanceContext';

export const TransactionTable = () => {
  const { getFilteredTransactions, role, deleteTransaction } = useContext(FinanceContext);
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  const transactions = getFilteredTransactions();

  const sortedTransactions = [...transactions].sort((a, b) => {
    let aVal = a[sortBy];
    let bVal = b[sortBy];

    if (sortBy === 'amount') {
      aVal = Number(aVal);
      bVal = Number(bVal);
    } else if (sortBy === 'date') {
      aVal = new Date(aVal);
      bVal = new Date(bVal);
    }

    return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
  });

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
      <h2 className="text-lg sm:text-xl font-bold mb-4 text-gray-800">Recent Transactions</h2>

      <div className="space-y-3 sm:hidden">
        {sortedTransactions.map((transaction) => (
          <div key={transaction.id} className="border rounded-lg p-3 bg-gray-50">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-gray-800">{transaction.category}</p>
                <p className="text-xs text-gray-500">{transaction.date}</p>
              </div>
              <span className={`px-2 py-1 rounded text-white text-xs font-medium ${
                transaction.type === 'income' ? 'bg-green-500' : 'bg-red-500'
              }`}>
                {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <p className={`font-semibold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
              </p>
              {role === 'admin' && (
                <button
                  onClick={() => deleteTransaction(transaction.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs transition"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="hidden sm:block overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="text-left py-3 px-4 cursor-pointer hover:bg-gray-200" onClick={() => handleSort('date')}>
              Date {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
            </th>
            <th className="text-left py-3 px-4">Category</th>
            <th className="text-left py-3 px-4">Type</th>
            <th className="text-left py-3 px-4 cursor-pointer hover:bg-gray-200" onClick={() => handleSort('amount')}>
              Amount {sortBy === 'amount' && (sortOrder === 'asc' ? '↑' : '↓')}
            </th>
            {role === 'admin' && <th className="text-left py-3 px-4">Action</th>}
          </tr>
        </thead>
        <tbody>
          {sortedTransactions.map((transaction) => (
            <tr key={transaction.id} className="border-b hover:bg-gray-50">
              <td className="py-3 px-4">{transaction.date}</td>
              <td className="py-3 px-4">{transaction.category}</td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded text-white text-xs font-medium ${
                  transaction.type === 'income' ? 'bg-green-500' : 'bg-red-500'
                }`}>
                  {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                </span>
              </td>
              <td className={`py-3 px-4 font-semibold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
              </td>
              {role === 'admin' && (
                <td className="py-3 px-4">
                  <button
                    onClick={() => deleteTransaction(transaction.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs transition"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
};
