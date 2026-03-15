import { getProject } from "@/lib/actions/projects";
export const dynamic = 'force-dynamic';
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import SoftCard from "@/components/SoftCard";
import {
    ArrowLeft,
    Calendar,
    Clock,
    FileText,
    Receipt as ReceiptIcon,
    User as UserIcon,
    MapPin,
    CheckCircle2,
    AlertCircle,
    Truck,
    CreditCard,
    ChevronRight,
    TrendingUp,
    Box,
    Flame,
    ShieldAlert
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProjectDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await getProject(id);

    if (!project) {
        notFound();
    }

    // Safe access to relations
    const receipts = project.receipts || [];
    const deliveries = project.deliveries || [];
    const contract = project.contract;

    const totalBilled = receipts.reduce((sum: number, r: any) => sum + r.global_price, 0);
    const totalPaid = receipts.reduce((sum: number, r: any) =>
        sum + (r.payments?.reduce((ps: number, p: any) => ps + p.amount, 0) || 0), 0
    );

    const contractPrice = contract?.total_price || 0;
    const remaining = contractPrice - totalBilled;
    const consumptionPercentage = contractPrice > 0 ? (totalBilled / contractPrice) * 100 : 0;

    // Enterprise Logic Checks
    const isDraft = project.status === 'DRAFT';
    const isActive = project.status === 'ACTIVE';
    const isCompleted = project.status === 'COMPLETED';
    const isContractSigned = contract?.status === 'SIGNED';

    return (
        <div className="space-y-10 font-sans pb-20 animate-in fade-in slide-in-from-bottom-2 duration-700">
            {/* Premium Industrial Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <Link href="/projects" className="p-3 bg-[var(--card)] rounded-xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all dark:text-white">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div className="space-y-1">
                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl font-black text-[var(--foreground)] tracking-tight uppercase">{project.title}</h1>
                            <span className={cn(
                                "inline-flex items-center rounded-lg px-2.5 py-1 text-[10px] font-black uppercase tracking-widest ring-1 ring-inset",
                                isActive ? "bg-green-500/10 text-green-600 ring-green-500/20 dark:text-green-400" :
                                    isDraft ? "bg-slate-500/10 text-slate-500 ring-slate-500/20 dark:text-slate-400" :
                                        "bg-blue-500/10 text-blue-600 ring-blue-500/20 dark:text-blue-400"
                            )}>
                                {project.status === 'DRAFT' ? 'BROUILLON' : project.status === 'ACTIVE' ? 'ACTIF' : 'TERMINÉ'}
                            </span>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-bold text-[var(--muted)] uppercase tracking-[0.15em]">
                            <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-blue-500" /> {project.site_location || 'REMOTE NODE'}</span>
                            {project.official_start_date ? (
                                <span className="flex items-center gap-1.5 text-green-600 dark:text-green-400"><Calendar className="h-3.5 w-3.5" /> DÉBUT OFFICIEL: {formatDate(project.official_start_date)}</span>
                            ) : (
                                <span className="flex items-center gap-1.5 opacity-60"><Calendar className="h-3.5 w-3.5" /> PRÉVU: {project.planned_start_date ? formatDate(project.planned_start_date) : 'À DÉTERMINER'}</span>
                            )}
                            <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {project.duration} MOIS</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    {!isContractSigned && !isCompleted && (
                        <Link href={`/projects/${id}/contract/new`} className="sona-button-primary bg-orange-500 hover:bg-orange-600 shadow-orange-500/20">
                            Traiter le Contrat
                        </Link>
                    )}
                    <Link href={`/projects/${id}/edit`} className="sona-button-primary">
                        Configurer le Projet
                    </Link>
                </div>
            </div>

            {!isContractSigned && (
                <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-6 flex items-start gap-4">
                    <ShieldAlert className="h-6 w-6 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                        <h4 className="text-sm font-black text-orange-900 dark:text-orange-400 uppercase tracking-widest">Alerte Workflow: Contrat en Attente</h4>
                        <p className="text-xs font-bold text-orange-800 dark:text-orange-300/80 mt-1">Ce projet est actuellement en statut BROUILLON. Aucun reçu financier ou évaluation de progression ne peut être enregistré tant qu'un contrat n'est pas signé et validé par l'administration.</p>
                    </div>
                </div>
            )}

            {/* Quick Access Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link href={`/projects/${id}/workers`} className="p-4 bg-[var(--card)] rounded-xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all flex flex-col items-center gap-2 group">
                    <UserIcon className="h-6 w-6 text-blue-500 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-black text-[var(--muted)] uppercase tracking-widest">Personnel</span>
                </Link>
                {/* Add more shortcuts if needed */}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">

                    <SoftCard title="Dossier Exécutif" description="Portée des Opérations">
                        <p className="text-[var(--foreground)] leading-relaxed font-bold opacity-80">
                            {project.object}
                        </p>
                    </SoftCard>

                    {/* Deliveries & Materials */}
                    <SoftCard
                        title="Livraisons Logistiques"
                        description="Suivi des Matériaux & Équipements"
                        actions={
                            isActive && (
                                <Link href={`/projects/${id}/materials/new`} className="text-[10px] font-black text-blue-500 uppercase tracking-widest hover:underline">
                                    + Enregistrer un Nœud Matériel
                                </Link>
                            )
                        }
                    >
                        <div className="space-y-4">
                            {deliveries.length === 0 ? (
                                <div className="py-12 text-center bg-slate-50/50 dark:bg-slate-800/20 rounded-2xl border-2 border-dashed border-black/5 dark:border-white/5">
                                    <Truck className="h-10 w-10 text-slate-200 dark:text-slate-700 mx-auto mb-3" />
                                    <p className="text-xs font-bold text-[var(--muted)] uppercase tracking-widest">Aucun nœud logistique trouvé.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {deliveries.map((delivery: any) => (
                                        <div key={delivery.id} className="p-4 bg-[var(--background)] rounded-xl border border-black/5 dark:border-white/5 flex items-center justify-between group cursor-pointer hover:shadow-soft transition-all">
                                            <div className="flex items-center gap-3">
                                                <div className="bg-blue-500/10 p-2 rounded-lg group-hover:bg-blue-600 transition-colors">
                                                    <Box className="h-4 w-4 text-blue-500 group-hover:text-white" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-[var(--foreground)]">{delivery.description}</p>
                                                    <p className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-tighter">{delivery.quantity} {delivery.unit} • {formatDate(delivery.delivery_date)}</p>
                                                </div>
                                            </div>
                                            <ChevronRight className="h-4 w-4 text-[var(--muted)]" />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </SoftCard>

                    {/* Monthly Progress Valuations */}
                    <SoftCard
                        title="Évaluations Mensuelles"
                        description="Situation de Travaux (PV)"
                        actions={
                            isContractSigned && (
                                <Link href={`/projects/${id}/receipts/new`} className="sona-button-primary !py-2 !px-4 text-[10px] uppercase tracking-[0.1em]">
                                    Créer un PV
                                </Link>
                            )
                        }
                    >
                        <div className="overflow-x-auto scrollbar-thin">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-black/5 dark:border-white/5 bg-slate-50/30 dark:bg-slate-800/10">
                                        <th className="pl-6 py-4 text-xs font-black text-[var(--muted)] uppercase tracking-widest">Période de Rapport</th>
                                        <th className="py-4 text-xs font-black text-[var(--muted)] uppercase tracking-widest">Montant Certifié</th>
                                        <th className="py-4 text-xs font-black text-[var(--muted)] uppercase tracking-widest">Statut / Liquidé</th>
                                        <th className="pr-6 py-4 text-right"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/5 dark:divide-white/5">
                                    {receipts.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="py-16 text-center text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em]">Aucune donnée financière enregistrée.</td>
                                        </tr>
                                    ) : (
                                        receipts.map((receipt: any) => {
                                            const paid = receipt.payments?.reduce((s: number, p: any) => s + p.amount, 0) || 0;
                                            const isFullyPaid = paid >= (receipt.global_price - 0.01);
                                            return (
                                                <tr key={receipt.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                                                    <td className="pl-6 py-6">
                                                        <div className="text-sm font-black text-[var(--foreground)]">PV #{receipt.month}/{receipt.year}</div>
                                                        <div className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-tighter">{formatDate(receipt.date)}</div>
                                                    </td>
                                                    <td className="py-6 font-black text-[var(--foreground)] text-sm">{formatCurrency(receipt.global_price)}</td>
                                                    <td className="py-6">
                                                        <div className="flex flex-col gap-2">
                                                            <span className={cn(
                                                                "inline-flex w-fit items-center rounded-lg px-2 py-0.5 text-[9px] font-black uppercase tracking-tight ring-1 ring-inset",
                                                                isFullyPaid ? "bg-green-500/10 text-green-600 ring-green-500/20 dark:text-green-400" : "bg-orange-500/10 text-orange-600 ring-orange-500/20 dark:text-orange-400"
                                                            )}>
                                                                {isFullyPaid ? 'Réglé' : 'En Cours'}
                                                            </span>
                                                            <div className="w-24 bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                                                <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, (paid / receipt.global_price) * 100)}%` }}></div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="pr-6 py-6 text-right">
                                                        <button className="p-2.5 rounded-xl hover:bg-white dark:hover:bg-slate-700 shadow-none hover:shadow-soft transition-all text-[var(--muted)] hover:text-blue-500">
                                                            <CreditCard className="h-4 w-4" />
                                                        </button>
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

                <div className="space-y-8">
                    {/* SonaTrack Financial Health */}
                    <SoftCard title="Santé de la Trésorerie" description="Solde & Engagement">
                        <div className="space-y-8 mt-6">
                            <div>
                                <div className="flex justify-between items-end mb-3">
                                    <span className="text-xs font-black text-[var(--muted)] uppercase tracking-widest">Progression Consolidée</span>
                                    <span className="text-sm font-black text-[var(--foreground)]">{Math.round(consumptionPercentage)}%</span>
                                </div>
                                <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-1 border border-black/5 dark:border-white/5">
                                    <div
                                        className={cn(
                                            "h-full rounded-full transition-all duration-1000",
                                            consumptionPercentage > 90 ? "bg-red-500 shadow-lg shadow-red-500/20" : "bg-blue-600 shadow-lg shadow-blue-500/20"
                                        )}
                                        style={{ width: `${Math.min(100, consumptionPercentage)}%` }}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4">
                                <div className="p-4 bg-slate-50/50 dark:bg-slate-800/10 rounded-2xl border border-black/5 dark:border-white/5">
                                    <span className="block text-xs font-black text-[var(--muted)] uppercase mb-2 tracking-widest">Valeur du Contrat Actif</span>
                                    <span className="text-xl font-black text-[var(--foreground)] tracking-tight">{formatCurrency(contractPrice)}</span>
                                </div>
                                <div className="p-4 bg-slate-50/50 dark:bg-slate-800/10 rounded-2xl border border-black/5 dark:border-white/5">
                                    <span className="block text-xs font-black text-[var(--muted)] uppercase mb-2 tracking-widest">Total Liquidé</span>
                                    <span className="text-xl font-black text-[var(--foreground)] tracking-tight">{formatCurrency(totalPaid)}</span>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-black/5 dark:border-white/5 flex flex-col gap-1">
                                <span className="text-[10px] font-black text-green-600 dark:text-green-500 uppercase tracking-widest">Engagement Résiduel</span>
                                <span className="text-3xl font-black text-green-600 dark:text-green-400">{formatCurrency(remaining)}</span>
                            </div>
                        </div>
                    </SoftCard>

                    {/* Supplier Info */}
                    <SoftCard title="Partenaire Stratégique" description="Unité Fournisseur Active">
                        {contract ? (
                            <div className="flex items-center gap-5 group cursor-pointer">
                                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-950 flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-blue-500/20 group-hover:scale-105 transition-transform">
                                    {contract.supplier.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="text-sm font-black text-[var(--foreground)] uppercase tracking-tight">{contract.supplier}</h4>
                                    <p className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-widest mt-0.5">ID: {contract.contract_id}</p>
                                    <Link href="#" className="flex items-center gap-1 text-[10px] font-black text-blue-500 hover:underline mt-2 tracking-widest uppercase">
                                        Analyse du Dossier <ArrowLeft className="h-3 w-3 rotate-180" />
                                    </Link>
                                </div>
                            </div>
                        ) : (
                            <div className="py-6 flex flex-col items-center gap-3">
                                <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest italic text-center">État Non Signé: Aucun Lien Fournisseur trouvé.</p>
                            </div>
                        )}
                    </SoftCard>

                    {/* SonaTrack Status Card */}
                    <div className="soft-card bg-slate-900 border-none p-6 text-white group cursor-pointer hover:bg-slate-800 transition-colors">
                        <div className="flex items-center justify-between mb-4">
                            <div className="h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center">
                                <Flame className="h-7 w-7 text-orange-500" />
                            </div>
                            <div className="h-2 w-2 rounded-full bg-green-500 shadow-lg shadow-green-500/50"></div>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50">Sécurité Industrielle</p>
                        <p className="text-xl font-black tracking-tight mt-1">SonaTrack Authentifié</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
