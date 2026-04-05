import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { SummaryCard } from '../components/SummaryCard';
import { BalanceChart } from '../components/BalanceChart';
import { ExpenseChart } from '../components/ExpenseChart';
import { TransactionTable } from '../components/TransactionTable';
import { Filters } from '../components/Filters';
import { RoleSwitcher } from '../components/RoleSwitcher';
import { Insights } from '../components/Insights';

export const Dashboard = () => {
  const { getSummaryData, getChartData } = useContext(FinanceContext);
  const summary = getSummaryData();
  const { lineData, pieData } = getChartData();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">💰 Finance Dashboard</h1>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-5 sm:py-8">
        {/* Role Switcher */}
        <RoleSwitcher />

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <SummaryCard
            title="Total Balance"
            amount={summary.totalBalance}
            icon="💳"
            bgColor="bg-blue-500"
          />
          <SummaryCard
            title="Total Income"
            amount={summary.totalIncome}
            icon="📈"
            bgColor="bg-green-500"
          />
          <SummaryCard
            title="Total Expenses"
            amount={summary.totalExpense}
            icon="📉"
            bgColor="bg-red-500"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <BalanceChart data={lineData} />
          <ExpenseChart data={pieData} />
        </div>

        {/* Filters */}
        <Filters />

        {/* Transactions Table */}
        <div className="mb-6 sm:mb-8">
          <TransactionTable />
        </div>

        {/* Insights */}
        <Insights />
      </div>
    </div>
  );
};
