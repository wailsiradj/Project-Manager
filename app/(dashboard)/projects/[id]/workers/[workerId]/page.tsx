import { getWorker, logAttendance, calculateSalary, endWorkerAssignment, markSalaryPaid, getSalary } from "@/lib/actions/workers";
import SoftCard from "@/components/SoftCard";
import { ArrowLeft, Calendar, CheckCircle2, XCircle, Coffee, Briefcase, User, DollarSign, Clock, FileCheck } from "lucide-react";
import Link from "next/link";
import { formatDate, formatCurrency, cn } from "@/lib/utils";
import { notFound } from "next/navigation";
import { redirect } from "next/navigation";

export default async function WorkerDetailsPage({ params }: { params: Promise<{ id: string, workerId: string }> }) {
    const { id, workerId } = await params;
    const assignment = await getWorker(workerId);

    if (!assignment) notFound();

    async function handleAttendance(formData: FormData) {
        "use server";
        await logAttendance(assignment!.id, formData);
    }

    async function handleCalculateSalary() {
        "use server";
        await calculateSalary(assignment!.id);
        redirect(`/projects/${id}/workers/${workerId}`);
    }

    async function handleEndAssignment(formData: FormData) {
        "use server";
        const endDate = new Date(formData.get('endDate') as string);
        await endWorkerAssignment(assignment!.id, endDate);
        redirect(`/projects/${id}/workers/${workerId}`);
    }

    async function handleMarkPaid(formData: FormData) {
        "use server";
        const paymentMethod = formData.get('paymentMethod') as string;
        const paymentReference = formData.get('paymentReference') as string;
        const paymentDate = new Date(formData.get('paymentDate') as string);
        const notes = formData.get('notes') as string;
        await markSalaryPaid(assignment!.id, paymentMethod, paymentReference, paymentDate, notes);
        redirect(`/projects/${id}/workers/${workerId}`);
    }

    const presentDays = assignment.attendances.filter((a: any) => a.status === 'PRESENT').length;
    const estimatedSalary = presentDays * assignment.worker.dailyRate;

    return (
        <div className="space-y-8 font-sans pb-20 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center gap-4">
                <Link href={`/projects/${id}/workers`} className="p-2.5 bg-[var(--card)] rounded-xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all dark:text-white">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div>
                    <h2 className="text-2xl font-black text-[var(--foreground)] tracking-tight uppercase">{assignment.worker.firstName} {assignment.worker.lastName}</h2>
                    <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em]">{assignment.worker.position} • {assignment.shiftPattern}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Attendance Logger */}
                <div className="lg:col-span-2 space-y-6">
                    <SoftCard title="Journal de Présence Quotidien" description="Enregistrer la présence pour aujourd'hui">
                        <form action={handleAttendance} className="flex flex-col sm:flex-row items-end gap-4 p-4 bg-slate-50 dark:bg-slate-800/20 rounded-xl border border-black/5 dark:border-white/5">
                            <div className="space-y-2 flex-1 w-full">
                                <label className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1">Date</label>
                                <input type="date" name="date" required defaultValue={new Date().toISOString().split('T')[0]} className="sona-input font-black" />
                            </div>
                            <div className="space-y-2 flex-1 w-full">
                                <label className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1">Statut</label>
                                <select name="status" className="sona-input font-black appearance-none">
                                    <option value="PRESENT">Présent (Journée Complète)</option>
                                    <option value="ABSENT">Absent</option>
                                    <option value="REST">Repos Récupération</option>
                                    <option value="TRAVEL">Voyage / Transit</option>
                                </select>
                            </div>
                            <button className="sona-button-primary w-full sm:w-auto">
                                Enregistrer
                            </button>
                        </form>

                        <div className="mt-8 space-y-4">
                            <h4 className="text-sm font-black text-[var(--foreground)] uppercase tracking-wide">Historique Récent</h4>
                            <div className="space-y-2">
                                {assignment.attendances.length === 0 ? (
                                    <p className="text-xs text-[var(--muted)] italic">Aucun enregistrement trouvé.</p>
                                ) : (
                                    assignment.attendances.map((rec: any) => (
                                        <div key={rec.id} className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-lg border border-black/5 dark:border-white/5">
                                            <span className="text-xs font-bold font-mono text-[var(--muted)]">{formatDate(rec.date)}</span>
                                            <span className={cn(
                                                "text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-md",
                                                rec.status === 'PRESENT' ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                                                    rec.status === 'ABSENT' ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" :
                                                        "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                                            )}>{rec.status}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </SoftCard>
                </div>

                {/* Worker Stats & Salary */}
                <div className="space-y-6">
                    <SoftCard title="Aperçu du Profil">
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-2 border-b border-black/5">
                                <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Taux Journalier</span>
                                <span className="font-black">{formatCurrency(assignment.worker.dailyRate)}/Jour</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-black/5">
                                <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Date de Déploiement</span>
                                <span className="font-black">{formatDate(assignment.startDate)}</span>
                            </div>
                            {assignment.endDate && (
                                <div className="flex justify-between items-center py-2 border-b border-black/5">
                                    <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Date de Fin</span>
                                    <span className="font-black">{formatDate(assignment.endDate)}</span>
                                </div>
                            )}
                            <div className="flex justify-between items-center py-2 border-b border-black/5">
                                <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Rotation</span>
                                <span className="font-black">{assignment.shiftPattern}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-black/5">
                                <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Statut</span>
                                <span className={cn(
                                    "text-[10px] font-black uppercase px-2 py-1 rounded",
                                    assignment.status === 'ACTIVE' ? "bg-green-500/10 text-green-600 dark:text-green-400" : "bg-slate-500/10 text-slate-500"
                                )}>{assignment.status === 'ACTIVE' ? 'ACTIF' : 'LIBÉRÉ'}</span>
                            </div>
                        </div>
                    </SoftCard>

                    {/* Salary Calculation */}
                    <SoftCard title="Calcul du Salaire" description="Jours travaillés et statut de paiement">
                        <div className="space-y-4">
                            <div className="bg-blue-500/10 rounded-xl p-4 border border-blue-500/20">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Jours Présents</span>
                                    <span className="text-lg font-black text-blue-600 dark:text-blue-400">{presentDays}</span>
                                </div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Taux Journalier</span>
                                    <span className="text-sm font-black">{formatCurrency(assignment.worker.dailyRate)}</span>
                                </div>
                                <div className="flex items-center justify-between pt-2 border-t border-blue-500/20">
                                    <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Total Estimé</span>
                                    <span className="text-xl font-black text-blue-600 dark:text-blue-400">{formatCurrency(estimatedSalary)}</span>
                                </div>
                            </div>

                            {assignment.salary ? (
                                <div className="space-y-3">
                                    <div className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-500/20">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[10px] font-bold text-[var(--muted)] uppercase">Montant Calculé</span>
                                            <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">{formatCurrency(assignment.salary.totalAmount)}</span>
                                        </div>
                                        <div className="text-[9px] font-bold text-[var(--muted)] uppercase">
                                            Calculé le: {formatDate(assignment.salary.calculatedAt)}
                                        </div>
                                    </div>

                                    {assignment.salary.paidAt ? (
                                        <div className="bg-green-500/10 rounded-xl p-4 border border-green-500/20">
                                            <div className="flex items-center gap-2 mb-2">
                                                <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                                                <span className="text-[10px] font-black text-green-600 dark:text-green-400 uppercase">Paiement Complété</span>
                                            </div>
                                            <div className="text-[9px] font-bold text-[var(--muted)] space-y-1">
                                                <div>Payé le: {formatDate(assignment.salary.paidAt)}</div>
                                                <div>Méthode: {assignment.salary.paymentMethod}</div>
                                                {assignment.salary.paymentReference && (
                                                    <div>Réf: {assignment.salary.paymentReference}</div>
                                                )}
                                            </div>
                                        </div>
                                    ) : (
                                        <form action={handleMarkPaid} className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/20 rounded-xl border border-black/5 dark:border-white/5">
                                            <h4 className="text-xs font-black text-[var(--foreground)] uppercase">Marquer comme Payé</h4>
                                            <input type="date" name="paymentDate" required defaultValue={new Date().toISOString().split('T')[0]} className="sona-input text-xs" />
                                            <select name="paymentMethod" required className="sona-input text-xs">
                                                <option value="Bank Transfer">Virement Bancaire</option>
                                                <option value="Check">Chèque</option>
                                                <option value="Cash">Espèces</option>
                                            </select>
                                            <input type="text" name="paymentReference" required placeholder="Référence de Paiement" className="sona-input text-xs" />
                                            <textarea name="notes" placeholder="Notes (optionnel)" className="sona-input text-xs min-h-[60px]" />
                                            <button type="submit" className="sona-button-primary w-full text-xs py-2">
                                                Marquer comme Payé
                                            </button>
                                        </form>
                                    )}
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {assignment.status === 'ACTIVE' ? (
                                        <form action={handleEndAssignment} className="space-y-3 p-4 bg-orange-500/10 rounded-xl border border-orange-500/20">
                                            <h4 className="text-xs font-black text-orange-600 dark:text-orange-400 uppercase flex items-center gap-2">
                                                <Clock className="h-4 w-4" />
                                                Terminer l'Affectation & Calculer le Salaire
                                            </h4>
                                            <input type="date" name="endDate" required defaultValue={new Date().toISOString().split('T')[0]} className="sona-input text-xs" />
                                            <button type="submit" className="sona-button-primary w-full text-xs py-2 bg-orange-600 hover:bg-orange-700">
                                                Terminer le Contrat & Calculer
                                            </button>
                                        </form>
                                    ) : (
                                        <form action={handleCalculateSalary} className="space-y-3">
                                            <button type="submit" className="sona-button-primary w-full text-xs py-2">
                                                <DollarSign className="h-3 w-3 inline mr-1" />
                                                Calculer le Salaire Final
                                            </button>
                                        </form>
                                    )}
                                </div>
                            )}
                        </div>
                    </SoftCard>
                </div>
            </div>
        </div>
    );
}
