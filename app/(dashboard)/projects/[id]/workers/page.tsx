import { getProjectWorkers } from "@/lib/actions/workers";
import { getProject } from "@/lib/actions/projects";
import SoftCard from "@/components/SoftCard";
import { ArrowLeft, UserPlus, Users, Calendar, Briefcase, User, DollarSign, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { formatDate, formatCurrency, cn } from "@/lib/utils";

export default async function WorkersPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await getProject(id);
    const workers = await getProjectWorkers(id);

    return (
        <div className="space-y-8 font-sans pb-20 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <Link href={`/projects/${id}`} className="p-2.5 bg-[var(--card)] rounded-xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all dark:text-white">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h2 className="text-2xl font-black text-[var(--foreground)] tracking-tight uppercase">Registre du Personnel</h2>
                        <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em]">Projet: {project?.title}</p>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <Link href={`/projects/${id}/workers/calendar`} className="px-4 py-2.5 rounded-xl border border-blue-500/40 text-[10px] font-black uppercase tracking-[0.2em] bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors flex items-center justify-center gap-2">
                        <Calendar className="h-3.5 w-3.5" />
                        Calendrier de Présence
                    </Link>
                    <Link href={`/projects/${id}/workers/new`} className="sona-button-primary flex items-center gap-2">
                        <UserPlus className="h-4 w-4" />
                        Enregistrer un Nouveau Personnel
                    </Link>
                </div>
            </div>

            <SoftCard title="Déploiements Actifs" description="Affectations et Horaires des Travailleurs">
                {workers.length === 0 ? (
                    <div className="py-16 text-center bg-slate-50/50 dark:bg-slate-800/20 rounded-2xl border-2 border-dashed border-black/5 dark:border-white/5">
                        <Users className="h-12 w-12 text-slate-200 dark:text-slate-700 mx-auto mb-4" />
                        <p className="text-xs font-bold text-[var(--muted)] uppercase tracking-widest">Aucun personnel actuellement assigné à ce nœud.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {workers.map((assignment: any) => (
                            <Link href={`/projects/${id}/workers/${assignment.workerId}`} key={assignment.id}>
                                <div className="p-6 bg-[var(--card)] rounded-2xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all group">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 font-black text-xl">
                                                {assignment.worker.firstName.charAt(0)}{assignment.worker.lastName.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-black text-[var(--foreground)] uppercase">{assignment.worker.firstName} {assignment.worker.lastName}</h4>
                                                <p className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-widest mt-0.5">{assignment.worker.position}</p>
                                            </div>
                                        </div>
                                        <span className={cn(
                                            "inline-flex items-center rounded-lg px-2 py-1 text-[9px] font-black uppercase tracking-widest ring-1 ring-inset",
                                            assignment.status === 'ACTIVE' ? "bg-green-500/10 text-green-600 ring-green-500/20" : "bg-slate-500/10 text-slate-500 ring-slate-500/20"
                                        )}>
                                            {assignment.status}
                                        </span>
                                    </div>

                                    <div className="space-y-3 pt-4 border-t border-black/5 dark:border-white/5">
                                        <div className="flex items-center justify-between text-[11px] font-bold text-[var(--muted)]">
                                            <span className="flex items-center gap-1.5"><Briefcase className="h-3 w-3" /> Modèle de Rotation</span>
                                            <span className="text-[var(--foreground)]">{assignment.shiftPattern}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-[11px] font-bold text-[var(--muted)]">
                                            <span className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> Date de Début</span>
                                            <span className="text-[var(--foreground)]">{formatDate(assignment.startDate)}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-[11px] font-bold text-[var(--muted)]">
                                            <span className="flex items-center gap-1.5"><User className="h-3 w-3" /> Taux Journalier</span>
                                            <span className="text-[var(--foreground)]">{formatCurrency(assignment.worker.dailyRate)}</span>
                                        </div>
                                        {assignment.salary && (
                                            <div className="flex items-center justify-between text-[11px] font-bold pt-2 border-t border-black/5 dark:border-white/5">
                                                <span className="flex items-center gap-1.5"><DollarSign className="h-3 w-3" /> Salaire</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[var(--foreground)]">{formatCurrency(assignment.salary.totalAmount)}</span>
                                                    {assignment.salary.paidAt && (
                                                        <CheckCircle2 className="h-3 w-3 text-green-500" title="Payé" />
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </SoftCard>
        </div>
    );
}
