import { useState } from 'react';
import { useStore } from '../../store/useStore';
import type { TransactionCategory, TransactionType } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { PlusCircle } from 'lucide-react';

export const TransactionForm = () => {
    const addTransaction = useStore((state) => state.addTransaction);

    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState<TransactionType>('expense');
    const [category, setCategory] = useState<TransactionCategory>('Food');
    const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);

    const categories: TransactionCategory[] = [
        'Housing', 'Food', 'Transport', 'Health', 'Education',
        'Entertainment', 'Shopping', 'Salary', 'Investment', 'Other'
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!description || !amount || !date) return;

        addTransaction({
            description,
            amount: parseFloat(amount),
            type,
            category,
            date: new Date(date).toISOString(),
        });

        // Reset some fields
        setDescription('');
        setAmount('');
    };

    return (
        <Card className="col-span-1 shadow-sm border-brand-500/10">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <PlusCircle className="h-5 w-5 text-brand-500" />
                    New Transaction
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Type</label>
                            <Select
                                value={type}
                                onChange={(e) => setType(e.target.value as TransactionType)}
                                className={type === 'income' ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}
                            >
                                <option value="expense">Expense</option>
                                <option value="income">Income</option>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Date</label>
                            <Input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <Input
                            placeholder="e.g., Grocery shopping"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Amount ($)</label>
                            <Input
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder="0.00"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Category</label>
                            <Select
                                value={category}
                                onChange={(e) => setCategory(e.target.value as TransactionCategory)}
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </Select>
                        </div>
                    </div>

                    <Button type="submit" className="w-full mt-2 font-semibold">
                        Add Transaction
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};
