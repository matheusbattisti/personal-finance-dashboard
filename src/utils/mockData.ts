import type { Transaction } from '../types';
import { subDays, formatISO } from 'date-fns';

export function generateMockTransactions(): Transaction[] {
    const categories = [
        { name: 'Salary', type: 'income', min: 4000, max: 8000 },
        { name: 'Housing', type: 'expense', min: 1000, max: 2000 },
        { name: 'Food', type: 'expense', min: 20, max: 150 },
        { name: 'Transport', type: 'expense', min: 15, max: 60 },
        { name: 'Health', type: 'expense', min: 50, max: 300 },
        { name: 'Education', type: 'expense', min: 100, max: 500 },
        { name: 'Entertainment', type: 'expense', min: 30, max: 200 },
        { name: 'Shopping', type: 'expense', min: 50, max: 400 },
    ];

    const transactions: Transaction[] = [];
    const today = new Date();

    // Salary for the last few months
    for (let i = 0; i <= 3; i++) {
        transactions.push({
            id: crypto.randomUUID(),
            description: 'Monthly Salary',
            amount: 5500,
            type: 'income',
            category: 'Salary',
            date: formatISO(subDays(today, i * 30 + 5)), // Around the 5th of each month
        });
    }

    // Generate around 20 random expenses over the last 90 days
    for (let i = 0; i < 20; i++) {
        // Pick a random expense category
        const expenseCategories = categories.filter(c => c.type === 'expense');
        const cat = expenseCategories[Math.floor(Math.random() * expenseCategories.length)];

        // Random amount between min and max
        const amount = Math.floor(Math.random() * (cat.max - cat.min + 1)) + cat.min;

        // Random date within the last 90 days
        const randomDaysAgo = Math.floor(Math.random() * 90);

        // Optional random desc prefix
        const descPrefixes = ['Grocery store', 'Uber to work', 'Netflix subscription', 'Pharmacy', 'Restaurant with friends', 'New shoes', 'Internet Bill', 'Rent'];
        const desc = descPrefixes[Math.floor(Math.random() * descPrefixes.length)];

        transactions.push({
            id: crypto.randomUUID(),
            description: desc,
            amount: amount,
            type: 'expense',
            category: cat.name as any,
            date: formatISO(subDays(today, randomDaysAgo)),
        });
    }

    // Sort descending by date
    return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
