import prisma from "@/lib/prisma";
export const dynamic = 'force-dynamic';
import { formatDate, cn } from "@/lib/utils";
import SoftCard from "@/components/SoftCard";
import {
    Box,
    Truck,
    MapPin,
    Layers,
    Search,
    CheckCircle2,
    PackageCheck,
    Zap
} from "lucide-react";
import Link from "next/link";

export default async function MaterialsPage() {
    const deliveries = await prisma.materialDelivery.findMany({
        include: {
            project: true
        },
        orderBy: { delivery_date: 'desc' }
    });

    const totalDeliveries = deliveries.length;
    const uniqueSites = [...new Set(deliveries.map(d => d.project.site_location).filter(Boolean))].length;

    return (
        <div className="space-y-10 font-sans pb-10 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1">Logistique / Chaîne d'Approvisionnement</h1>
                    <h2 className="text-3xl font-black text-[var(--foreground)] tracking-tight">Nœuds Matériels</h2>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="soft-card p-8 flex items-center gap-8 group">
                    <div className="bg-blue-600/10 p-5 rounded-3xl border border-blue-500/20 group-hover:bg-blue-600 transition-all group-hover:shadow-lg group-hover:shadow-blue-500/30">
                        <Truck className="h-10 w-10 text-blue-600 dark:text-blue-400 group-hover:text-white" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">Opérations Logistiques Totales</p>
                        <p className="text-4xl font-black text-[var(--foreground)] mt-1">{totalDeliveries}</p>
                    </div>
                </div>

                <div className="soft-card p-8 flex items-center gap-8 group">
                    <div className="bg-amber-600/10 p-5 rounded-3xl border border-amber-500/20 group-hover:bg-amber-600 transition-all group-hover:shadow-lg group-hover:shadow-amber-500/30">
                        <Zap className="h-10 w-10 text-amber-600 dark:text-amber-400 group-hover:text-white" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest">Sites d'Approvisionnement Actifs</p>
                        <p className="text-4xl font-black text-[var(--foreground)] mt-1">{uniqueSites}</p>
                    </div>
                </div>
            </div>

            <SoftCard title="Registre Logistique" description="Analyse du Flux d'Approvisionnement en Temps Réel">
                <div className="overflow-x-auto scrollbar-thin">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 dark:bg-slate-800/20">
                                <th className="pl-6 py-4 text-[10px] font-black text-[var(--muted)] uppercase tracking-widest border-b border-black/5 dark:border-white/5">Actif & Réf. Nœud</th>
                                <th className="py-4 text-[10px] font-black text-[var(--muted)] uppercase tracking-widest border-b border-black/5 dark:border-white/5">Site de Déploiement Stratégique</th>
                                <th className="py-4 text-[10px] font-black text-[var(--muted)] uppercase tracking-widest border-b border-black/5 dark:border-white/5">Volume / Unité</th>
                                <th className="py-4 text-[10px] font-black text-[var(--muted)] uppercase tracking-widest border-b border-black/5 dark:border-white/5">Date d'Arrivée</th>
                                <th className="pr-6 py-4 text-right border-b border-black/5 dark:border-white/5"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5 dark:divide-white/5">
                            {deliveries.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="py-24 text-center text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em] italic">Aucun flux logistique actif détecté.</td>
                                </tr>
                            ) : (
                                deliveries.map((delivery) => (
                                    <tr key={delivery.id} className="group hover:bg-slate-50/30 dark:hover:bg-slate-800/10 transition-colors">
                                        <td className="pl-6 py-6">
                                            <div className="text-sm font-black text-[var(--foreground)] uppercase tracking-tight">{delivery.description}</div>
                                            <div className="text-[9px] font-bold text-blue-500 uppercase mt-1">REF-LOG: {delivery.reference}</div>
                                        </td>
                                        <td className="py-6">
                                            <Link href={`/projects/${delivery.project_id}`} className="text-xs font-black text-[var(--foreground)] hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1.5 uppercase transition-colors">
                                                <Layers className="h-3 w-3 opacity-50" /> {delivery.project.title}
                                            </Link>
                                            {delivery.project.site_location && (
                                                <div className="flex items-center gap-1 text-[10px] font-bold text-[var(--muted)] uppercase mt-1 pl-4.5">
                                                    <MapPin className="h-2.5 w-2.5" /> {delivery.project.site_location}
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-6 font-black text-[var(--foreground)] text-sm">
                                            {delivery.quantity} <span className="text-[10px] text-[var(--muted)] uppercase ml-1 opacity-70 tracking-tighter">{delivery.unit}</span>
                                        </td>
                                        <td className="py-6 text-xs font-bold text-[var(--muted)] whitespace-nowrap italic">
                                            {formatDate(delivery.delivery_date)}
                                        </td>
                                        <td className="pr-6 py-6 text-right">
                                            <span className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[9px] font-black uppercase tracking-tighter bg-blue-500/10 text-blue-600 dark:text-blue-400 ring-1 ring-blue-500/20">
                                                <PackageCheck className="h-3.5 w-3.5" /> {delivery.status === 'DELIVERED' ? 'LIVRÉ' : delivery.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </SoftCard>
        </div>
    );
}
