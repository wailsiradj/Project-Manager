import prisma from "@/lib/prisma";
export const dynamic = 'force-dynamic';
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import SoftCard from "@/components/SoftCard";
import {
    CreditCard,
    DollarSign,
    TrendingUp,
    Search,
    CheckCircle2,
    Clock,
    ArrowUpRight,
    ShieldCheck,
    Activity
} from "lucide-react";
import Link from "next/link";

export default async function FinancialsPage() {
    const receipts = await prisma.receipt.findMany({
        include: {
            project: true,
            payments: true
        },
        orderBy: { date: 'desc' }
    });

    const totalBilled = receipts.reduce((s, r) => s + r.global_price, 0);
    const totalPaid = receipts.reduce((s, r) => s + r.payments.reduce((ps, p) => ps + p.amount, 0), 0);
    const totalOutstanding = totalBilled - totalPaid;

    return (
        <div className="space-y-10 font-sans pb-10 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1">Trésorerie / Analyse de Certification</h1>
                    <h2 className="text-3xl font-black text-[var(--foreground)] tracking-tight">Vélocité Financière</h2>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="soft-card p-6 bg-slate-900 dark:bg-slate-900 border-none relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 text-white group-hover:scale-110 transition-transform">
                        <DollarSign className="h-20 w-20" />
                    </div>
                    <div className="flex items-center justify-between mb-4 relative z-10">
                        <div className="bg-blue-600/20 p-2 rounded-xl">
                            <Activity className="h-5 w-5 text-blue-400" />
                        </div>
                        <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Certifié Agrégé</span>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest relative z-10">Actifs Facturés Consolidés</p>
                    <p className="text-3xl font-black text-white mt-1 relative z-10">{formatCurrency(totalBilled)}</p>
                </div>

                <div className="soft-card p-6 border border-black/5 dark:border-white/5 bg-[var(--card)]">
                    <div className="flex items-center justify-between mb-4">
                        <div className="bg-emerald-500/10 p-2 rounded-xl border border-emerald-500/20">
                            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                        </div>
                        <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Liquidé</span>
                    </div>
                    <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">Capital Certifié Payé</p>
                    <p className="text-3xl font-black text-[var(--foreground)] mt-1 tracking-tight">{formatCurrency(totalPaid)}</p>
                </div>

                <div className="soft-card p-6 border border-black/5 dark:border-white/5 bg-[var(--card)]">
                    <div className="flex items-center justify-between mb-4">
                        <div className="bg-orange-500/10 p-2 rounded-xl border border-orange-500/20">
                            <Clock className="h-5 w-5 text-orange-500" />
                        </div>
                        <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">En Attente</span>
                    </div>
                    <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">Solde d'Actifs Résiduel</p>
                    <p className="text-3xl font-black text-orange-600 dark:text-orange-400 mt-1 tracking-tight">{formatCurrency(totalOutstanding)}</p>
                </div>
            </div>

            <SoftCard title="Registre des Transactions" description="Suivi de Certification & Règlement">
                <div className="overflow-x-auto scrollbar-thin">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 dark:bg-slate-800/20 border-b border-black/5 dark:border-white/5">
                                <th className="pl-6 py-4 text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">Nœud d'Actif & Période</th>
                                <th className="py-4 text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">Valeur Certifiée</th>
                                <th className="py-4 text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">Profondeur Liquidée</th>
                                <th className="py-4 text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">Statut de Règlement</th>
                                <th className="pr-6 py-4 text-right"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5 dark:divide-white/5">
                            {receipts.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="py-24 text-center text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em] italic">Aucune donnée de certification identifiée.</td>
                                </tr>
                            ) : (
                                receipts.map((receipt) => {
                                    const paid = receipt.payments.reduce((s, p) => s + p.amount, 0);
                                    const status = paid >= (receipt.global_price - 0.01) ? 'Réglé' : paid > 0 ? 'Partiel' : 'En Attente';
                                    return (
                                        <tr key={receipt.id} className="group hover:bg-slate-50/30 dark:hover:bg-slate-800/10 transition-colors">
                                            <td className="pl-6 py-6">
                                                <Link href={`/projects/${receipt.project_id}`} className="block">
                                                    <div className="text-sm font-black text-[var(--foreground)] group-hover:text-blue-500 transition-colors uppercase tracking-tight truncate max-w-xs">{receipt.project.title}</div>
                                                    <div className="text-[10px] font-bold text-[var(--muted)] uppercase mt-1 tracking-tighter">PV-REF: {receipt.month}/{receipt.year} • {formatDate(receipt.date)}</div>
                                                </Link>
                                            </td>
                                            <td className="py-6 font-black text-[var(--foreground)] text-sm">{formatCurrency(receipt.global_price)}</td>
                                            <td className="py-6">
                                                <div className="text-sm font-black text-emerald-600 dark:text-emerald-400">{formatCurrency(paid)}</div>
                                                {paid < (receipt.global_price - 0.01) && (
                                                    <div className="text-[10px] font-black text-red-400 mt-0.5 opacity-80 uppercase tracking-tighter">-{formatCurrency(receipt.global_price - paid)} E/A</div>
                                                )}
                                            </td>
                                            <td className="py-6">
                                                <span className={cn(
                                                    "inline-flex items-center rounded-lg px-2.5 py-1 text-[9px] font-black uppercase tracking-tight ring-1 ring-inset",
                                                    status === 'Réglé' ? "bg-green-500/10 text-green-600 ring-green-500/20 dark:text-green-400" :
                                                        status === 'Partiel' ? "bg-blue-500/10 text-blue-600 ring-blue-500/20 dark:text-blue-400" :
                                                            "bg-orange-500/10 text-orange-600 ring-orange-500/20 dark:text-orange-400"
                                                )}>
                                                    {status}
                                                </span>
                                            </td>
                                            <td className="pr-6 py-6 text-right">
                                                <Link
                                                    href={`/financials/payments/new?receiptId=${receipt.id}`}
                                                    className="sona-button-primary !py-2 !px-4 text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 ml-auto !shadow-none hover:!shadow-lg transition-all"
                                                >
                                                    Liquider <ArrowUpRight className="h-3 w-3" />
                                                </Link>
                                            </td>
                                        </tr>
                                    )
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </SoftCard>
        </div>
    );
}
