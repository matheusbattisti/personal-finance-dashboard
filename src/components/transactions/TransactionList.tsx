import { useState, useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import type { TransactionCategory } from '../../types';
import { format, isWithinInterval, subDays, startOfMonth, endOfMonth } from 'date-fns';
import { Filter, Trash2, ArrowDownCircle, ArrowUpCircle, Receipt } from 'lucide-react';

type PeriodFilter = 'all' | 'last7days' | 'last30days' | 'thisMonth';

export const TransactionList = () => {
    const { transactions, deleteTransaction } = useStore();
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState<TransactionCategory | 'All'>('All');
    const [periodFilter, setPeriodFilter] = useState<PeriodFilter>('all');

    const categories: (TransactionCategory | 'All')[] = [
        'All', 'Housing', 'Food', 'Transport', 'Health', 'Education',
        'Entertainment', 'Shopping', 'Salary', 'Investment', 'Other'
    ];

    const filteredTransactions = useMemo(() => {
        return transactions.filter(t => {
            // Search filter
            if (search && !t.description.toLowerCase().includes(search.toLowerCase())) return false;

            // Category filter
            if (categoryFilter !== 'All' && t.category !== categoryFilter) return false;

            // Period filter
            const tDate = new Date(t.date);
            const now = new Date();
            if (periodFilter === 'last7days') {
                if (!isWithinInterval(tDate, { start: subDays(now, 7), end: now })) return false;
            } else if (periodFilter === 'last30days') {
                if (!isWithinInterval(tDate, { start: subDays(now, 30), end: now })) return false;
            } else if (periodFilter === 'thisMonth') {
                if (!isWithinInterval(tDate, { start: startOfMonth(now), end: endOfMonth(now) })) return false;
            }

            return true;
        });
    }, [transactions, search, categoryFilter, periodFilter]);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    };

    return (
        <Card className="col-span-1 lg:col-span-2">
            <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <CardTitle>Recent Transactions</CardTitle>

                    <div className="flex flex-col sm:flex-row gap-2 items-center">
                        <div className="relative w-full sm:w-auto">
                            <Filter className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search..."
                                className="pl-8 pb-1 pt-1 h-9"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <Select
                            className="h-9"
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value as any)}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </Select>

                        <Select
                            className="h-9"
                            value={periodFilter}
                            onChange={(e) => setPeriodFilter(e.target.value as any)}
                        >
                            <option value="all">All Time</option>
                            <option value="thisMonth">This Month</option>
                            <option value="last30days">Last 30 Days</option>
                            <option value="last7days">Last 7 Days</option>
                        </Select>
                    </div>
                </div>
            </CardHeader>

            <CardContent>
                {filteredTransactions.length > 0 ? (
                    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 no-scrollbar">
                        {filteredTransactions.map(t => (
                            <div
                                key={t.id}
                                className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors animate-fade-in"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`p-2 rounded-full flex-shrink-0 ${t.type === 'income' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'}`}>
                                        {t.type === 'income' ? <ArrowUpCircle className="h-5 w-5" /> : <ArrowDownCircle className="h-5 w-5" />}
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-sm sm:text-base capitalize">{t.description}</h4>
                                        <p className="text-xs text-muted-foreground mt-0.5">
                                            {format(new Date(t.date), 'MMM dd, yyyy')} • {t.category}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <span className={`font-semibold ${t.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-foreground'}`}>
                                        {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                                    </span>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 text-muted-foreground hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 md:opacity-100"
                                        onClick={() => deleteTransaction(t.id)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="py-12 text-center text-muted-foreground animate-fade-in">
                        <div className="flex justify-center mb-4">
                            <div className="bg-muted p-4 rounded-full">
                                <Receipt className="h-8 w-8 opacity-50" />
                            </div>
                        </div>
                        <p className="text-lg font-medium">No transactions found</p>
                        <p className="text-sm mt-1">Try changing your filters or add a new transaction.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};
