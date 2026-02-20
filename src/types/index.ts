export type TransactionType = 'income' | 'expense';

export type TransactionCategory =
    | 'Housing'
    | 'Food'
    | 'Transport'
    | 'Health'
    | 'Education'
    | 'Entertainment'
    | 'Shopping'
    | 'Salary'
    | 'Investment'
    | 'Other';

export interface Transaction {
    id: string;
    description: string;
    amount: number;
    type: TransactionType;
    category: TransactionCategory;
    date: string; // ISO string
}

export interface Goal {
    target: number;
    saved: number; // calculated from transactions or manual
}

export interface AppState {
    transactions: Transaction[];
    monthlyGoal: number;
    theme: 'light' | 'dark';

    // Actions
    addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
    deleteTransaction: (id: string) => void;
    setMonthlyGoal: (amount: number) => void;
    toggleTheme: () => void;
    seedMockData: () => void;
}
