import { useEffect } from 'react';
import { useStore } from './store/useStore';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { SummaryCards } from './components/dashboard/SummaryCards';
import { ExpensePieChart } from './components/dashboard/ExpensePieChart';
import { IncomeExpenseBarChart } from './components/dashboard/IncomeExpenseBarChart';
import { SavingsGoalCard } from './components/dashboard/SavingsGoalCard';
import { TransactionForm } from './components/transactions/TransactionForm';
import { TransactionList } from './components/transactions/TransactionList';

function App() {
  const { seedMockData } = useStore();

  useEffect(() => {
    // Generate mock data if there are no transactions yet
    seedMockData();
  }, [seedMockData]);

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's an overview of your finances.
          </p>
        </div>

        {/* Top Summary Cards */}
        <SummaryCards />

        {/* Charts & Goals */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <ExpensePieChart />
          <IncomeExpenseBarChart />
          <SavingsGoalCard />
        </div>

        {/* Transactions Section */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-4 mt-4">Transactions</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <TransactionForm />
            <TransactionList />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default App;
