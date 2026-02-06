import Sidebar from "@/components/Sidebar";
import ThemeToggle from "@/components/ThemeToggle";
import MobileNav from "@/components/MobileNav";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-[var(--background)] overflow-hidden transition-colors duration-300">
            {/* Sidebar - Desktop Only */}
            <aside className="hidden lg:block w-72 flex-shrink-0 h-full">
                <Sidebar title="SonaTrack" />
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto overflow-x-hidden relative flex flex-col min-w-0 w-full">
                {/* Subtle background glow for SonaTrack aesthetic */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                <div className="p-4 lg:p-8 max-w-7xl w-full mx-auto relative flex-1 flex flex-col">
                    <header className="flex items-center justify-between mb-8 shrink-0">
                        <div className="flex items-center gap-3">
                            <MobileNav />
                            <h1 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">SonaTrack / Gestionnaire de Projets Énergétiques</h1>
                        </div>
                        <div className="flex items-center gap-4">
                            <ThemeToggle />
                            <div className="h-10 w-10 rounded-xl bg-blue-600 shadow-lg shadow-blue-500/20 flex items-center justify-center font-black text-white shrink-0">
                                S
                            </div>
                        </div>
                    </header>

                    <div className="flex-1 w-full">
                        {children}
                    </div>

                    <footer className="mt-10 py-6 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between shrink-0 gap-4">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center sm:text-left">© 2026 SonaTrack Entreprise</p>
                        <div className="flex gap-4">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Usage Interne Uniquement</span>
                        </div>
                    </footer>
                </div>
            </main>
        </div>
    );
}
