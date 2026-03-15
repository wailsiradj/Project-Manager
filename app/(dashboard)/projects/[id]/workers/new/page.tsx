import { createWorker } from "@/lib/actions/workers";
import { getProject } from "@/lib/actions/projects";
import SoftCard from "@/components/SoftCard";
import { ArrowLeft, UserPlus, Briefcase, Calendar, DollarSign, User, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function NewWorkerPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await getProject(id);

    if (!project?.contract) {
        return (
            <div className="max-w-xl mx-auto pt-20 text-center space-y-6">
                <div className="bg-orange-500/10 border border-orange-500/20 rounded-3xl p-10 flex flex-col items-center gap-4">
                    <ShieldAlert className="h-12 w-12 text-orange-500" />
                    <h3 className="text-xl font-black text-orange-900 dark:text-orange-400 uppercase tracking-widest">Action Bloquée</h3>
                    <p className="text-sm font-bold text-orange-800 dark:text-orange-300/80">
                        Le personnel ne peut pas être enregistré sur un projet sans un contrat actif signé. Veuillez d'abord traiter le contrat.
                    </p>
                    <Link href={`/projects/${id}`} className="sona-button-primary bg-orange-500 hover:bg-orange-600 mt-4">
                        Retour au Projet
                    </Link>
                </div>
            </div>
        )
    }

    async function handleCreate(formData: FormData) {
        "use server";
        if (!project?.contract) throw new Error("No contract found");
        await createWorker(id, project.contract.id, formData);
        redirect(`/projects/${id}/workers`);
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8 font-sans pb-20 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center gap-4">
                <Link href={`/projects/${id}/workers`} className="p-2.5 bg-[var(--card)] rounded-xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all dark:text-white">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div>
                    <h2 className="text-2xl font-black text-[var(--foreground)] tracking-tight uppercase">Intégrer du Personnel</h2>
                    <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em]">Affectation à: {project.contract.contract_id}</p>
                </div>
            </div>

            <SoftCard>
                <form action={handleCreate} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="firstName" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Prénom</label>
                            <input
                                type="text"
                                name="firstName"
                                id="firstName"
                                required
                                className="sona-input font-black"
                                placeholder="ex: Karim"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="lastName" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Nom</label>
                            <input
                                type="text"
                                name="lastName"
                                id="lastName"
                                required
                                className="sona-input font-black"
                                placeholder="ex: Benzine"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="position" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Rôle / Poste</label>
                        <div className="relative group">
                            <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500" />
                            <input
                                type="text"
                                name="position"
                                id="position"
                                required
                                className="sona-input pl-12 font-black"
                                placeholder="ex: Superviseur HSE"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="phone" className="text-xs font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Téléphone (Optionnel)</label>
                            <input
                                type="tel"
                                name="phone"
                                id="phone"
                                className="sona-input font-black"
                                placeholder="+213 XXX XXX XXX"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-xs font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Email (Optionnel)</label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                className="sona-input font-black"
                                placeholder="email@exemple.com"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="dailyRate" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Taux Journalier (DZD)</label>
                            <div className="relative group">
                                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500" />
                                <input
                                    type="number"
                                    step="0.01"
                                    name="dailyRate"
                                    id="dailyRate"
                                    required
                                    className="sona-input pl-12 font-black"
                                    placeholder="0.00"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="startDate" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Date de Déploiement</label>
                            <div className="relative group">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500" />
                                <input
                                    type="date"
                                    name="startDate"
                                    id="startDate"
                                    required
                                    className="sona-input pl-12 font-black"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="shiftPattern" className="text-[10px] font-black text-[var(--muted)] uppercase tracking-widest ml-1 text-blue-500/80">Modèle de Rotation</label>
                        <select
                            name="shiftPattern"
                            id="shiftPattern"
                            className="sona-input font-black appearance-none"
                        >
                            <option value="4x4">4 Semaines Actif / 4 Semaines Repos</option>
                            <option value="6x2">6 Semaines Actif / 2 Semaines Repos</option>
                            <option value="6x3">6 Semaines Actif / 3 Semaines Repos</option>
                            <option value="Continuous">Déploiement Continu</option>
                        </select>
                    </div>

                    <div className="pt-8 flex flex-col items-center gap-4">
                        <button type="submit" className="sona-button-primary w-full py-4 flex items-center justify-center gap-3 text-lg">
                            <UserPlus className="h-5 w-5" />
                            Confirmer l'Affectation
                        </button>
                    </div>
                </form>
            </SoftCard>
        </div>
    );
}
