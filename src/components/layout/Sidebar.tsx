import { useEffect } from 'react';
import type { HTMLAttributes } from 'react';
import { useStore } from '../../store/useStore';
import { cn } from '../../lib/utils';
import { LayoutDashboard, Receipt, Settings, Moon, Sun, Wallet } from 'lucide-react';
import { Button } from '../ui/Button';

export interface SidebarProps extends HTMLAttributes<HTMLDivElement> { }

export const Sidebar = ({ className, ...props }: SidebarProps) => {
    const { theme, toggleTheme } = useStore();

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
    }, [theme]);

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', active: true },
        { icon: Receipt, label: 'Transactions', active: false },
        { icon: Settings, label: 'Settings', active: false },
    ];

    return (
        <div className={cn("flex flex-col gap-4 py-8 px-4 h-full relative", className)} {...props}>
            <div className="flex items-center gap-2 px-2 mb-8">
                <div className="bg-brand-500 text-white p-2 rounded-xl">
                    <Wallet size={24} />
                </div>
                <span className="font-bold text-xl tracking-tight">FinDash.</span>
            </div>

            <nav className="flex-1 space-y-1">
                {navItems.map((item) => (
                    <button
                        key={item.label}
                        className={cn(
                            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                            item.active
                                ? "bg-brand-500/10 text-brand-600 dark:text-brand-400"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                    >
                        <item.icon className="h-5 w-5" />
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="mt-auto pt-4 border-t">
                <div className="flex items-center justify-between px-2">
                    <span className="text-sm font-medium text-muted-foreground">Theme</span>
                    <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full">
                        {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </Button>
                </div>
            </div>
        </div>
    );
};
