import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';

export const Insights = () => {
  const { getInsights, getSummaryData } = useContext(FinanceContext);
  const insights = getInsights();
  const summary = getSummaryData();

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Financial Insights</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
          <p className="text-sm text-gray-600">Total Transactions</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{insights.totalTransactions}</p>
        </div>
        <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-500">
          <p className="text-sm text-gray-600">Total Income</p>
          <p className="text-2xl font-bold text-green-600 mt-1">₹{insights.totalIncome.toLocaleString('en-IN')}</p>
        </div>
        <div className="bg-red-50 rounded-lg p-4 border-l-4 border-red-500">
          <p className="text-sm text-gray-600">Total Expense</p>
          <p className="text-2xl font-bold text-red-600 mt-1">₹{insights.totalExpense.toLocaleString('en-IN')}</p>
        </div>
        <div className={`rounded-lg p-4 border-l-4 ${summary.savings >= 0 ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'}`}>
          <p className="text-sm text-gray-600">Savings</p>
          <p className={`text-2xl font-bold mt-1 ${summary.savings >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ₹{summary.savings.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t">
        <p className="text-lg font-semibold text-gray-800 mb-3">Top Spending Category</p>
        <p className="text-3xl font-bold text-orange-600">{insights.highestSpendingCategory}</p>
        <p className="text-sm text-gray-600 mt-2">This is your highest spending category</p>
      </div>
    </div>
  );
};
