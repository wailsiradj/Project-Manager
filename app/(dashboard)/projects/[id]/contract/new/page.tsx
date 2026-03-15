import { createContract } from "@/lib/actions/contracts";
import { getProject } from "@/lib/actions/projects";
import { redirect, notFound } from "next/navigation";
import SoftCard from "@/components/SoftCard";
import { ArrowLeft, FileText, User, Calendar, DollarSign, Clock, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default async function NewContractPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const project = await getProject(id);

    if (!project) notFound();

    async function handleAction(formData: FormData) {
        "use server";
        await createContract(id, formData);
        redirect(`/projects/${id}`);
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8 font-sans pb-20 animate-in fade-in duration-500">
            <div className="flex items-center gap-4">
                <Link href={`/projects/${id}`} className="p-2.5 bg-[var(--card)] rounded-xl border border-black/5 dark:border-white/5 shadow-soft hover:shadow-soft-lg transition-all dark:text-white">
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div>
                    <h2 className="text-2xl font-black text-[var(--foreground)] tracking-tight uppercase">Formaliser le Contrat</h2>
                    <p className="text-[10px] font-black text-[var(--muted)] uppercase tracking-[0.2em]">Protocole d'Engagement Stratégique</p>
                </div>
            </div>

            <SoftCard title="Référence du Projet" className="bg-blue-600 text-white border-none shadow-blue-500/20">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Identifiant de l'Actif</p>
                <h3 className="text-xl font-black mt-1">{project.title}</h3>
            </SoftCard>

            <SoftCard>
                <form action={handleAction} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="contract_id" className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">ID du Contrat (Réf)</label>
                            <div className="relative group">
                                <FileText className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                <input type="text" name="contract_id" id="contract_id" placeholder="SON-CON-2026-XXXX" required className="sona-input pl-12 font-black" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="supplier" className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Fournisseur Assigné</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                <input type="text" name="supplier" id="supplier" placeholder="Nom du Partenaire Stratégique" required className="sona-input pl-12 font-black" />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 space-y-2">
                            <label htmlFor="total_price" className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Engagement Fixe Total (DZD)</label>
                            <div className="relative group">
                                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                <input type="number" step="0.01" name="total_price" id="total_price" required className="sona-input pl-12 font-black" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="duration" className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Durée (Mois)</label>
                            <div className="relative group">
                                <Clock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                <input type="number" name="duration" id="duration" defaultValue={project.duration} required className="sona-input pl-12 font-black" />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-black/5 dark:border-white/5">
                        <div className="space-y-2">
                            <label htmlFor="submission_date" className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Date de Soumission</label>
                            <input type="date" name="submission_date" id="submission_date" defaultValue={new Date().toISOString().split('T')[0]} required className="sona-input font-black cursor-pointer" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="signed_date" className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest ml-1">Date de Signature Stratégique</label>
                            <input type="date" name="signed_date" id="signed_date" className="sona-input font-black border-emerald-500/20 bg-emerald-500/5 focus:bg-emerald-500/10 cursor-pointer" />
                            <p className="text-[9px] font-bold text-emerald-600/70 uppercase px-1">Définir la date de signature active automatiquement le nœud du projet.</p>
                        </div>
                    </div>

                    <div className="pt-8 flex justify-center">
                        <button type="submit" className="sona-button-primary w-full py-4 text-lg flex items-center justify-center gap-3">
                            <ShieldCheck className="h-5 w-5" />
                            Authentifier & Engager le Contrat
                        </button>
                    </div>
                </form>
            </SoftCard>
        </div>
    );
}
