import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppState } from '../types';
import { generateMockTransactions } from '../utils/mockData';

export const useStore = create<AppState>()(
    persist(
        (set) => ({
            transactions: [],
            monthlyGoal: 3000, // default target goal
            theme: 'dark', // default theme

            addTransaction: (transaction) => set((state) => ({
                transactions: [{ ...transaction, id: crypto.randomUUID() }, ...state.transactions]
            })),

            deleteTransaction: (id) => set((state) => ({
                transactions: state.transactions.filter(t => t.id !== id)
            })),

            setMonthlyGoal: (amount) => set({ monthlyGoal: amount }),

            toggleTheme: () => set((state) => {
                const newTheme = state.theme === 'light' ? 'dark' : 'light';
                return { theme: newTheme };
            }),

            seedMockData: () => set((state) => {
                if (state.transactions.length === 0) {
                    return { transactions: generateMockTransactions() };
                }
                return state;
            })
        }),
        {
            name: 'finance-dashboard-storage',
        }
    )
);
