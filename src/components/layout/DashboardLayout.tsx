import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

export const DashboardLayout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="flex min-h-screen w-full bg-background no-scrollbar">
            {/* Desktop Sidebar */}
            <div className="hidden border-r bg-card/50 backdrop-blur-xl md:block md:w-64 lg:w-72">
                <Sidebar className="h-full" />
            </div>

            <div className="flex flex-1 flex-col overflow-hidden">
                {/* Mobile Nav Top Bar */}
                <header className="flex h-16 items-center border-b bg-card/50 px-4 backdrop-blur-xl md:hidden">
                    <div className="font-bold text-lg text-brand-600 dark:text-brand-400">FinDash.</div>
                    {/* We'll keep it simple for now or you can add a Sheet for mobile menu */}
                </header>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 lg:p-8">
                    <div className="mx-auto max-w-7xl animate-fade-in space-y-6">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};
