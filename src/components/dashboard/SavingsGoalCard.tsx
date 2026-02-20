import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Target, TrendingUp } from 'lucide-react';

export const SavingsGoalCard = () => {
    const { monthlyGoal, setMonthlyGoal, transactions } = useStore();
    const [isEditing, setIsEditing] = useState(false);
    const [tempGoal, setTempGoal] = useState(monthlyGoal.toString());

    // Calculate current month's savings (Income - Expense)
    const currentMonthTransactions = transactions.filter(t => {
        const d = new Date(t.date);
        const now = new Date();
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });

    const totalIncome = currentMonthTransactions
        .filter((t) => t.type === 'income')
        .reduce((acc, curr) => acc + curr.amount, 0);

    const totalExpense = currentMonthTransactions
        .filter((t) => t.type === 'expense')
        .reduce((acc, curr) => acc + curr.amount, 0);

    const currentSavings = Math.max(0, totalIncome - totalExpense); // Prevent negative display
    const progressPercentage = Math.min(100, Math.round((currentSavings / monthlyGoal) * 100)) || 0;

    const handleSave = () => {
        const num = parseFloat(tempGoal);
        if (!isNaN(num) && num > 0) {
            setMonthlyGoal(num);
        }
        setIsEditing(false);
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    };

    return (
        <Card className="col-span-1 border-brand-500/20 shadow-brand-500/5">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-brand-500" />
                    Monthly Savings Goal
                </CardTitle>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    className="h-8 text-xs text-brand-600 dark:text-brand-400"
                >
                    {isEditing ? 'Save' : 'Edit Goal'}
                </Button>
            </CardHeader>

            <CardContent>
                {isEditing ? (
                    <div className="flex items-center gap-2 mt-2">
                        <span className="text-muted-foreground">$</span>
                        <Input
                            type="number"
                            value={tempGoal}
                            onChange={(e) => setTempGoal(e.target.value)}
                            className="h-10 font-bold"
                            autoFocus
                            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                        />
                    </div>
                ) : (
                    <div className="mt-2">
                        <div className="flex items-end justify-between mb-2">
                            <div>
                                <span className="text-3xl font-bold tracking-tight">{formatCurrency(currentSavings)}</span>
                                <span className="text-sm text-muted-foreground ml-2">/ {formatCurrency(monthlyGoal)}</span>
                            </div>
                            <span className="text-sm font-semibold text-brand-600 dark:text-brand-400">
                                {progressPercentage}%
                            </span>
                        </div>

                        <div className="h-3 w-full bg-muted rounded-full overflow-hidden">
                            <div
                                className="h-full bg-brand-500 rounded-full transition-all duration-1000 ease-out"
                                style={{ width: `${progressPercentage}%` }}
                            />
                        </div>

                        {progressPercentage >= 100 && (
                            <p className="flex items-center gap-1 text-xs text-green-500 mt-3 font-medium animate-fade-in">
                                <TrendingUp className="h-3 w-3" />
                                Goal Reached! Great job this month.
                            </p>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );
};
