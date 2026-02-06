"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    Home,
    Briefcase,
    Box,
    CreditCard,
    LogOut,
    ShieldCheck,
    ChevronRight,
    Flame
} from "lucide-react"
import { cn } from "@/lib/utils"
import { logout } from "@/lib/logout-action"

const navigation = [
    { name: 'Tableau de bord', href: '/dashboard', icon: Home },
    { name: 'Projets & Pipeline', href: '/projects', icon: Briefcase },
    { name: 'Suivi des Matériaux', href: '/materials', icon: Box },
    { name: 'Paiements & Trésorerie', href: '/financials', icon: CreditCard },
]

export default function Sidebar({ title = "SonaTrack" }: { title?: string }) {
    const pathname = usePathname()

    return (
        <div className="flex grow flex-col gap-y-6 overflow-y-auto px-6 h-full glass-panel dark:bg-slate-900/50">
            <div className="flex h-20 shrink-0 items-center gap-3 px-2">
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-2 rounded-xl shadow-lg shadow-blue-500/30">
                    <Flame className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight uppercase">{title}</span>
            </div>

            <nav className="flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-8">
                    <li>
                        <div className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest px-2 mb-4">Logistique Principale</div>
                        <ul role="list" className="space-y-1.5">
                            {navigation.map((item) => {
                                const isActive = pathname.startsWith(item.href)
                                return (
                                    <li key={item.name}>
                                        <Link
                                            href={item.href}
                                            className={cn(
                                                isActive
                                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                                                    : 'text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800/50',
                                                'group flex items-center justify-between rounded-xl p-3 text-sm font-bold transition-all duration-200'
                                            )}
                                        >
                                            <div className="flex items-center gap-x-3">
                                                <item.icon
                                                    className={cn(
                                                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400',
                                                        'h-5 w-5 shrink-0'
                                                    )}
                                                    aria-hidden="true"
                                                />
                                                {item.name}
                                            </div>
                                            {isActive && <ChevronRight className="h-4 w-4 text-white/50" />}
                                        </Link>
                                    </li>
                                )
                            })}
                        </ul>
                    </li>

                    <li className="mt-auto pb-6">
                        <div className="px-2 mb-6">
                            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 border border-blue-100/50 dark:border-blue-800/30">
                                <div className="flex items-center gap-2 mb-3">
                                    <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                    <p className="text-[10px] font-black text-blue-900 dark:text-blue-200 uppercase tracking-widest">Statut de Conformité</p>
                                </div>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-lg font-black text-blue-600 dark:text-blue-400">98.2%</span>
                                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-tighter">Sécurité du Site</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={async () => await logout()}
                            className="group flex w-full items-center gap-x-3 rounded-xl p-3 text-sm font-bold text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/10 hover:text-red-600 dark:hover:text-red-500 transition-all border-none bg-transparent cursor-pointer"
                        >
                            <LogOut
                                className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-red-600 transition-colors"
                                aria-hidden="true"
                            />
                            Déconnecter
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    )
}
