"use client"

import { formatCurrency, formatDate, cn } from "@/lib/utils";
import Link from "next/link";
import { Plus, MapPin, Briefcase, ChevronRight, Clock } from "lucide-react";
import SoftCard from "@/components/SoftCard";
import ProjectFilters from "@/components/ProjectFilters";
import { useState, useMemo } from "react";

export default function ProjectsList({ initialProjects }: { initialProjects: any[] }) {
    const [filters, setFilters] = useState({ search: "", status: "ALL", location: "ALL" });

    const statuses = useMemo(() => Array.from(new Set(initialProjects.map(p => p.status))), [initialProjects]);
    const locations = useMemo(() => Array.from(new Set(initialProjects.map(p => p.site_location).filter(Boolean))), [initialProjects]);

    const filteredProjects = useMemo(() => {
        return initialProjects.filter(p => {
            const matchesSearch = !filters.search ||
                p.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                p.object.toLowerCase().includes(filters.search.toLowerCase()) ||
                (p.contract?.supplier || "").toLowerCase().includes(filters.search.toLowerCase());

            const matchesStatus = filters.status === "ALL" || p.status === filters.status;
            const matchesLocation = filters.location === "ALL" || p.site_location === filters.location;

            return matchesSearch && matchesStatus && matchesLocation;
        });
    }, [initialProjects, filters]);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1">Portefeuille Sectoriel</h1>
                    <h2 className="text-3xl font-black text-[var(--foreground)] tracking-tight">Opérations Actives</h2>
                </div>
                <Link
                    href="/projects/new"
                    className="sona-button-primary flex items-center gap-2 group"
                >
                    <Plus className="h-4 w-4 transition-transform group-hover:rotate-90" />
                    Initialiser un Projet
                </Link>
            </div>

            <SoftCard className="p-0 overflow-hidden">
                <ProjectFilters
                    statuses={statuses}
                    locations={locations}
                    onFilterChange={setFilters}
                />

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                                <th className="px-6 py-4 text-[10px] font-black text-[var(--muted)] uppercase tracking-widest border-b border-black/5 dark:border-white/5">Identifiant du Projet</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[var(--muted)] uppercase tracking-widest border-b border-black/5 dark:border-white/5">Statut du Workflow</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[var(--muted)] uppercase tracking-widest border-b border-black/5 dark:border-white/5">Unité Financière</th>
                                <th className="px-6 py-4 text-[10px] font-black text-[var(--muted)] uppercase tracking-widest border-b border-black/5 dark:border-white/5">Calendrier Projeté</th>
                                <th className="px-6 py-4 text-right border-b border-black/5 dark:border-white/5"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/5 dark:divide-white/5">
                            {filteredProjects.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-32 text-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <div className="h-16 w-16 rounded-3xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                                                <Briefcase className="h-8 w-8 text-slate-200 dark:text-slate-700" />
                                            </div>
                                            <p className="text-sm font-bold text-[var(--muted)]">Aucun résultat correspondant à vos paramètres.</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredProjects.map((project: any) => (
                                    <tr key={project.id} className="group hover:bg-slate-50/30 dark:hover:bg-slate-800/20 transition-all duration-200">
                                        <td className="px-6 py-7">
                                            <Link href={`/projects/${project.id}`} className="block">
                                                <div className="text-sm font-black text-[var(--foreground)] group-hover:text-blue-500 transition-colors uppercase tracking-tight">{project.title}</div>
                                                <div className="text-[10px] font-bold text-[var(--muted)] mt-1 tracking-tight line-clamp-1 italic">{project.object}</div>
                                            </Link>
                                        </td>
                                        <td className="px-6 py-7">
                                            <div className="flex flex-col gap-2">
                                                <span className={cn(
                                                    "inline-flex w-fit items-center rounded-lg px-2.5 py-1 text-[10px] font-black uppercase tracking-tighter ring-1 ring-inset",
                                                    project.status === 'ACTIVE' ? "bg-green-500/10 text-green-600 ring-green-500/20 dark:text-green-400" :
                                                        project.status === 'DRAFT' ? "bg-slate-500/10 text-slate-600 ring-slate-500/20 dark:text-slate-400" :
                                                            "bg-blue-500/10 text-blue-600 ring-blue-500/20 dark:text-blue-400"
                                                )}>
                                                    {project.status}
                                                </span>
                                                {project.site_location && (
                                                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--muted)]">
                                                        <MapPin className="h-3 w-3 text-red-400" />
                                                        {project.site_location}
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-7">
                                            <div className="text-sm font-black text-[var(--foreground)] tracking-tighter">
                                                {project.total_estimated_price ? formatCurrency(project.total_estimated_price) : '--'}
                                            </div>
                                            <div className="text-[9px] font-bold text-[var(--muted)] mt-1 uppercase">BUDGET EST. HT</div>
                                        </td>
                                        <td className="px-6 py-7 text-sm font-bold text-[var(--foreground)] whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <Clock className="h-3.5 w-3.5 text-blue-500/50" />
                                                {project.duration} Mois
                                            </div>
                                            <div className="text-[10px] font-bold text-[var(--muted)] mt-1 uppercase tracking-tighter">
                                                Créé le {formatDate(project.createdAt)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-7 text-right">
                                            <Link
                                                href={`/projects/${project.id}`}
                                                className="p-3 rounded-xl hover:bg-white dark:hover:bg-slate-700 shadow-none hover:shadow-soft inline-flex items-center transition-all group/btn"
                                            >
                                                <ChevronRight className="h-5 w-5 text-slate-300 group-hover/btn:text-blue-500 transition-colors" />
                                            </Link>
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
